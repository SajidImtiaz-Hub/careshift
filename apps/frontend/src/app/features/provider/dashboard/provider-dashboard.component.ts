import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Shift } from '../../../core/models/shift.model';
import { ShiftsService } from '../../../core/services/shifts.service';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';
import { LoadingStateComponent } from '../../../shared/components/loading-state/loading-state.component';

@Component({
  selector: 'app-provider-dashboard',
  standalone: true,
  imports: [RouterLink, LoadingStateComponent, EmptyStateComponent],
  template: `
    <div class="space-y-6">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 class="text-2xl font-bold">Provider dashboard</h1>
          <p class="text-slate-600">Manage shifts, review applicants, and confirm bookings.</p>
        </div>
        <a routerLink="/provider/shifts/new" class="btn-primary">Post a shift</a>
      </div>

      @if (loading()) {
        <app-loading-state />
      } @else if (!shifts().length) {
        <app-empty-state
          title="No shifts posted"
          description="Create your first shift to start receiving applications."
        />
      } @else {
        <div class="grid gap-4 md:grid-cols-3">
          <div class="card">
            <p class="text-sm text-slate-500">Total shifts</p>
            <p class="text-3xl font-bold">{{ shifts().length }}</p>
          </div>
          <div class="card">
            <p class="text-sm text-slate-500">Open</p>
            <p class="text-3xl font-bold">{{ openCount() }}</p>
          </div>
          <div class="card">
            <p class="text-sm text-slate-500">Confirmed</p>
            <p class="text-3xl font-bold">{{ confirmedCount() }}</p>
          </div>
        </div>

        <div class="space-y-3">
          <h2 class="text-lg font-semibold">Recent shifts</h2>
          @for (shift of shifts().slice(0, 5); track shift.id) {
            <div class="card flex flex-wrap items-center justify-between gap-2">
              <div>
                <p class="font-semibold">{{ shift.title }}</p>
                <p class="text-sm text-slate-500">{{ shift.status }} · {{ shift._count?.applications ?? 0 }} applicants</p>
              </div>
              <a [routerLink]="['/provider/shifts', shift.id, 'applicants']" class="btn-secondary text-sm"
                >Applicants</a
              >
            </div>
          }
        </div>
      }
    </div>
  `,
})
export class ProviderDashboardComponent implements OnInit {
  private shiftsService = inject(ShiftsService);
  loading = signal(true);
  shifts = signal<Shift[]>([]);

  openCount = () => this.shifts().filter((s) => s.status === 'OPEN').length;
  confirmedCount = () => this.shifts().filter((s) => s.status === 'CONFIRMED').length;

  ngOnInit() {
    this.shiftsService.providerMine().subscribe({
      next: (data) => {
        this.shifts.set(data);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }
}
