import { Component, OnInit, inject, signal } from '@angular/core';
import { ApiService } from '../../../core/services/api.service';
import { LoadingStateComponent } from '../../../shared/components/loading-state/loading-state.component';

@Component({
  selector: 'app-admin-shifts',
  standalone: true,
  imports: [LoadingStateComponent],
  template: `
    <h1 class="mb-4 text-2xl font-bold">All shifts</h1>
    @if (loading()) {
      <app-loading-state />
    } @else {
      <div class="space-y-3">
        @for (s of shifts(); track s.id) {
          <div class="card text-sm">
            <p class="font-semibold">{{ s.title }}</p>
            <p class="text-slate-500">{{ s.status }} · {{ s.provider?.organizationName }}</p>
          </div>
        }
      </div>
    }
  `,
})
export class AdminShiftsComponent implements OnInit {
  private api = inject(ApiService);
  loading = signal(true);
  shifts = signal<{ id: string; title: string; status: string; provider?: { organizationName?: string } }[]>([]);

  ngOnInit() {
    this.api.get('/admin/shifts').subscribe({
      next: (data) => {
        this.shifts.set(data as never);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }
}
