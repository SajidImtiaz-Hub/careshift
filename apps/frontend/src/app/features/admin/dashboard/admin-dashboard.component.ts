import { Component, OnInit, inject, signal } from '@angular/core';
import { ApiService } from '../../../core/services/api.service';
import { LoadingStateComponent } from '../../../shared/components/loading-state/loading-state.component';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [LoadingStateComponent],
  template: `
    <h1 class="mb-4 text-2xl font-bold">Admin overview</h1>
    @if (loading()) {
      <app-loading-state />
    } @else if (stats()) {
      <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div class="card"><p class="text-sm text-slate-500">Users</p><p class="text-2xl font-bold">{{ stats()!.users }}</p></div>
        <div class="card"><p class="text-sm text-slate-500">Pending carers</p><p class="text-2xl font-bold">{{ stats()!.pendingCarers }}</p></div>
        <div class="card"><p class="text-sm text-slate-500">Pending providers</p><p class="text-2xl font-bold">{{ stats()!.pendingProviders }}</p></div>
        <div class="card"><p class="text-sm text-slate-500">Shifts</p><p class="text-2xl font-bold">{{ stats()!.shifts }}</p></div>
      </div>
    }
  `,
})
export class AdminDashboardComponent implements OnInit {
  private api = inject(ApiService);
  loading = signal(true);
  stats = signal<AdminStats | null>(null);

  ngOnInit() {
    this.api.get<AdminStats>('/admin/dashboard').subscribe({
      next: (data) => {
        this.stats.set(data);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }
}

interface AdminStats {
  users: number;
  pendingCarers: number;
  pendingProviders: number;
  shifts: number;
}
