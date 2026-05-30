import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ShiftApplication } from '../../../core/models/shift.model';
import { ApplicationsService } from '../../../core/services/applications.service';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';
import { LoadingStateComponent } from '../../../shared/components/loading-state/loading-state.component';

@Component({
  selector: 'app-my-applications',
  standalone: true,
  imports: [RouterLink, LoadingStateComponent, EmptyStateComponent],
  template: `
    <h1 class="mb-4 text-2xl font-bold">My applications</h1>
    @if (loading()) {
      <app-loading-state />
    } @else if (!items().length) {
      <app-empty-state title="No applications" description="Apply to open shifts to see them here." />
    } @else {
      <div class="space-y-3">
        @for (app of items(); track app.id) {
          <div class="card">
            <div class="flex justify-between gap-2">
              <div>
                <h2 class="font-semibold">{{ app.shift?.title }}</h2>
                <p class="text-sm text-slate-500">{{ app.shift?.location }}</p>
              </div>
              <span class="text-xs font-medium uppercase text-slate-500">{{ app.status }}</span>
            </div>
            <a [routerLink]="['/carer/shifts', app.shiftId]" class="mt-2 inline-block text-sm text-brand-600"
              >View shift</a
            >
          </div>
        }
      </div>
    }
  `,
})
export class MyApplicationsComponent implements OnInit {
  private applications = inject(ApplicationsService);
  loading = signal(true);
  items = signal<ShiftApplication[]>([]);

  ngOnInit() {
    this.applications.mine().subscribe({
      next: (data) => {
        this.items.set(data);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }
}
