import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Shift } from '../../../core/models/shift.model';
import { ShiftsService } from '../../../core/services/shifts.service';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';
import { ErrorStateComponent } from '../../../shared/components/error-state/error-state.component';
import { LoadingStateComponent } from '../../../shared/components/loading-state/loading-state.component';

@Component({
  selector: 'app-shift-list',
  standalone: true,
  imports: [
    RouterLink,
    DatePipe,
    CurrencyPipe,
    LoadingStateComponent,
    EmptyStateComponent,
    ErrorStateComponent,
  ],
  template: `
    <div class="space-y-4">
      <h1 class="text-2xl font-bold">Available shifts</h1>
      @if (loading()) {
        <app-loading-state />
      } @else if (error()) {
        <app-error-state [message]="error()!" />
      } @else if (!shifts().length) {
        <app-empty-state title="No open shifts" description="New shifts will appear here when providers post them." />
      } @else {
        <div class="grid gap-4">
          @for (shift of shifts(); track shift.id) {
            <a [routerLink]="['/carer/shifts', shift.id]" class="card block hover:border-brand-300">
              <div class="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 class="font-semibold">{{ shift.title }}</h2>
                  <p class="text-sm text-slate-600">{{ shift.careType }} · {{ shift.location }}</p>
                </div>
                <span class="rounded-full bg-brand-50 px-2 py-1 text-xs font-medium text-brand-700">{{
                  shift.urgency
                }}</span>
              </div>
              <p class="mt-2 text-sm text-slate-500">
                {{ shift.shiftDate | date: 'mediumDate' }} · {{ shift.startTime }}–{{ shift.endTime }}
              </p>
              <p class="mt-2 font-medium">{{ shift.hourlyRate | currency: 'GBP' }}/hr</p>
            </a>
          }
        </div>
      }
    </div>
  `,
})
export class ShiftListComponent implements OnInit {
  private shiftsService = inject(ShiftsService);
  loading = signal(true);
  error = signal<string | null>(null);
  shifts = signal<Shift[]>([]);

  ngOnInit() {
    this.shiftsService.listOpen().subscribe({
      next: (data) => {
        this.shifts.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Could not load shifts');
        this.loading.set(false);
      },
    });
  }
}
