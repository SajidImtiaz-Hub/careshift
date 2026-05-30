import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ShiftsService } from '../../../core/services/shifts.service';
import { ErrorStateComponent } from '../../../shared/components/error-state/error-state.component';

@Component({
  selector: 'app-create-shift',
  standalone: true,
  imports: [ReactiveFormsModule, ErrorStateComponent],
  template: `
    <h1 class="mb-4 text-2xl font-bold">Post a shift</h1>
    <form class="card max-w-2xl space-y-4" [formGroup]="form" (ngSubmit)="submit()">
      @if (error()) {
        <app-error-state [message]="error()!" />
      }
      <div>
        <label class="mb-1 block text-sm font-medium">Title</label>
        <input class="input-field" formControlName="title" />
      </div>
      <div>
        <label class="mb-1 block text-sm font-medium">Care type / role</label>
        <input class="input-field" formControlName="careType" />
      </div>
      <div class="grid gap-4 sm:grid-cols-3">
        <div>
          <label class="mb-1 block text-sm font-medium">Date</label>
          <input class="input-field" type="date" formControlName="shiftDate" />
        </div>
        <div>
          <label class="mb-1 block text-sm font-medium">Start</label>
          <input class="input-field" type="time" formControlName="startTime" />
        </div>
        <div>
          <label class="mb-1 block text-sm font-medium">End</label>
          <input class="input-field" type="time" formControlName="endTime" />
        </div>
      </div>
      <div class="grid gap-4 sm:grid-cols-2">
        <div>
          <label class="mb-1 block text-sm font-medium">Hourly rate (£)</label>
          <input class="input-field" type="number" step="0.01" formControlName="hourlyRate" />
        </div>
        <div>
          <label class="mb-1 block text-sm font-medium">Est. hours</label>
          <input class="input-field" type="number" formControlName="hoursEstimated" />
        </div>
      </div>
      <div>
        <label class="mb-1 block text-sm font-medium">Location</label>
        <input class="input-field" formControlName="location" />
      </div>
      <div>
        <label class="mb-1 block text-sm font-medium">Urgency</label>
        <select class="input-field" formControlName="urgency">
          <option value="PLANNED">Planned</option>
          <option value="URGENT">Urgent</option>
          <option value="SAME_DAY">Same day</option>
        </select>
      </div>
      <div>
        <label class="mb-1 block text-sm font-medium">Notes</label>
        <textarea class="input-field" rows="3" formControlName="notes"></textarea>
      </div>
      <div class="flex gap-3">
        <button class="btn-secondary" type="button" (click)="submit(false)">Save draft</button>
        <button class="btn-primary" type="submit" [disabled]="form.invalid || loading()">
          Publish shift
        </button>
      </div>
    </form>
  `,
})
export class CreateShiftComponent {
  private fb = inject(FormBuilder);
  private shifts = inject(ShiftsService);
  private router = inject(Router);
  loading = signal(false);
  error = signal<string | null>(null);

  form = this.fb.nonNullable.group({
    title: ['', Validators.required],
    careType: ['', Validators.required],
    shiftDate: ['', Validators.required],
    startTime: ['09:00', Validators.required],
    endTime: ['17:00', Validators.required],
    hourlyRate: [14, [Validators.required, Validators.min(0)]],
    hoursEstimated: [8, [Validators.required, Validators.min(1)]],
    location: ['', Validators.required],
    urgency: ['PLANNED', Validators.required],
    notes: [''],
  });

  submit(publish = true) {
    if (this.form.invalid) return;
    this.loading.set(true);
    this.shifts.create({ ...this.form.getRawValue(), publish }).subscribe({
      next: () => this.router.navigate(['/provider/shifts']),
      error: () => {
        this.error.set('Failed to create shift');
        this.loading.set(false);
      },
    });
  }
}
