import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApplicationsService } from '../../../core/services/applications.service';
import { ProfilesService } from '../../../core/services/profiles.service';
import { ShiftsService } from '../../../core/services/shifts.service';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';
import { ErrorStateComponent } from '../../../shared/components/error-state/error-state.component';
import { LoadingStateComponent } from '../../../shared/components/loading-state/loading-state.component';

@Component({
  selector: 'app-carer-dashboard',
  standalone: true,
  imports: [RouterLink, LoadingStateComponent, EmptyStateComponent, ErrorStateComponent],
  template: `
    <div class="space-y-6">
      <div>
        <h1 class="text-2xl font-bold">Carer dashboard</h1>
        <p class="text-slate-600">Find shifts, track applications, and complete your profile.</p>
      </div>

      @if (profileIncomplete()) {
        <div class="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          Complete your profile and compliance documents to improve booking chances.
          <a routerLink="/carer/profile" class="ml-1 font-medium underline">Go to profile</a>
        </div>
      }

      @if (loading()) {
        <app-loading-state />
      } @else if (error()) {
        <app-error-state [message]="error()!" />
      } @else {
        <div class="grid gap-4 md:grid-cols-3">
          <div class="card">
            <p class="text-sm text-slate-500">Open shifts</p>
            <p class="mt-1 text-3xl font-bold">{{ openCount() }}</p>
            <a routerLink="/carer/shifts" class="mt-3 inline-block text-sm text-brand-600">Browse</a>
          </div>
          <div class="card">
            <p class="text-sm text-slate-500">My applications</p>
            <p class="mt-1 text-3xl font-bold">{{ myApplications().length }}</p>
            <a routerLink="/carer/applications" class="mt-3 inline-block text-sm text-brand-600">View all</a>
          </div>
          <div class="card">
            <p class="text-sm text-slate-500">Confirmed upcoming</p>
            <p class="mt-1 text-3xl font-bold">{{ confirmedCount() }}</p>
          </div>
        </div>

        @if (!myApplications().length) {
          <app-empty-state
            title="No applications yet"
            description="Browse open shifts and apply to get started."
          />
        }
      }
    </div>
  `,
})
export class CarerDashboardComponent implements OnInit {
  private shifts = inject(ShiftsService);
  private applicationsApi = inject(ApplicationsService);
  private profiles = inject(ProfilesService);

  loading = signal(true);
  error = signal<string | null>(null);
  openCount = signal(0);
  myApplications = signal<{ status: string }[]>([]);
  profileIncomplete = signal(false);

  confirmedCount = () =>
    this.myApplications().filter((a) => a.status === 'ACCEPTED').length;

  ngOnInit() {
    this.profiles.getCarer().subscribe({
      next: (p) => this.profileIncomplete.set(!p.profileComplete),
    });

    this.shifts.listOpen().subscribe({
      next: (list) => this.openCount.set(list.length),
      error: () => this.error.set('Failed to load shifts'),
    });

    this.applicationsApi.mine().subscribe({
      next: (list) => {
        this.myApplications.set(list);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to load applications');
        this.loading.set(false);
      },
    });
  }
}
