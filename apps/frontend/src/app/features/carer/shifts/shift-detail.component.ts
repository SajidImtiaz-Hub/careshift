import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Shift } from '../../../core/models/shift.model';
import { ApplicationsService } from '../../../core/services/applications.service';
import { ShiftsService } from '../../../core/services/shifts.service';
import { ErrorStateComponent } from '../../../shared/components/error-state/error-state.component';
import { LoadingStateComponent } from '../../../shared/components/loading-state/loading-state.component';

@Component({
  selector: 'app-shift-detail',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink,
    DatePipe,
    CurrencyPipe,
    LoadingStateComponent,
    ErrorStateComponent,
  ],
  template: `
    <a routerLink="/carer/shifts" class="text-sm text-brand-600">← Back to shifts</a>
    @if (loading()) {
      <app-loading-state class="mt-4 block" />
    } @else if (error()) {
      <app-error-state class="mt-4 block" [message]="error()!" />
    } @else if (shift()) {
      <div class="card mt-4 space-y-3">
        <h1 class="text-2xl font-bold">{{ shift()!.title }}</h1>
        <p class="text-slate-600">{{ shift()!.careType }} · {{ shift()!.location }}</p>
        <p>
          {{ shift()!.shiftDate | date: 'fullDate' }} · {{ shift()!.startTime }}–{{
            shift()!.endTime
          }}
        </p>
        <p class="text-lg font-semibold">{{ shift()!.hourlyRate | currency: 'GBP' }}/hour</p>
        @if (shift()!.notes) {
          <p class="text-sm text-slate-600">{{ shift()!.notes }}</p>
        }

        @if (applied()) {
          <p class="rounded-lg bg-green-50 p-3 text-sm text-green-800">You have applied to this shift.</p>
        } @else {
          <form class="space-y-3 border-t border-slate-200 pt-4" [formGroup]="form" (ngSubmit)="apply()">
            <label class="block text-sm font-medium">Message (optional)</label>
            <textarea class="input-field" rows="3" formControlName="message"></textarea>
            <button class="btn-primary" type="submit" [disabled]="submitting()">
              {{ submitting() ? 'Applying...' : 'Apply for shift' }}
            </button>
          </form>
        }
      </div>
    }
  `,
})
export class ShiftDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private shifts = inject(ShiftsService);
  private applications = inject(ApplicationsService);
  private fb = inject(FormBuilder);

  loading = signal(true);
  submitting = signal(false);
  error = signal<string | null>(null);
  shift = signal<Shift | null>(null);
  applied = signal(false);

  form = this.fb.group({ message: [''] });

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.shifts.get(id).subscribe({
      next: (s) => {
        this.shift.set(s);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Shift not found');
        this.loading.set(false);
      },
    });

    this.applications.mine().subscribe({
      next: (apps) => this.applied.set(apps.some((a) => a.shiftId === id)),
    });
  }

  apply() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.submitting.set(true);
    this.applications.apply(id, this.form.value.message ?? undefined).subscribe({
      next: () => {
        this.applied.set(true);
        this.submitting.set(false);
      },
      error: () => {
        this.error.set('Application failed');
        this.submitting.set(false);
      },
    });
  }
}
