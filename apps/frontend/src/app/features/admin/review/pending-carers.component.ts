import { Component, OnInit, inject, signal } from '@angular/core';
import { ApiService } from '../../../core/services/api.service';
import { LoadingStateComponent } from '../../../shared/components/loading-state/loading-state.component';

@Component({
  selector: 'app-pending-carers',
  standalone: true,
  imports: [LoadingStateComponent],
  template: `
    <h1 class="mb-4 text-2xl font-bold">Pending carers</h1>
    @if (loading()) {
      <app-loading-state />
    } @else {
      <div class="space-y-3">
        @for (c of carers(); track c.id) {
          <div class="card flex flex-wrap justify-between gap-2 text-sm">
            <div>
              <p class="font-semibold">{{ c.firstName }} {{ c.lastName }}</p>
              <p class="text-slate-500">{{ c.user?.email }}</p>
            </div>
            <div class="flex gap-2">
              <button class="btn-primary text-sm" (click)="verify(c.id, 'VERIFIED')">Verify</button>
              <button class="btn-secondary text-sm" (click)="verify(c.id, 'REJECTED')">Reject</button>
            </div>
          </div>
        }
      </div>
    }
  `,
})
export class PendingCarersComponent implements OnInit {
  private api = inject(ApiService);
  loading = signal(true);
  carers = signal<{ id: string; firstName?: string; lastName?: string; user?: { email: string } }[]>([]);

  ngOnInit() {
    this.api.get<typeof this.carers extends { (): infer T } ? T : never>('/admin/carers/pending').subscribe({
      next: (data) => {
        this.carers.set(data as never);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  verify(id: string, status: string) {
    this.api.patch(`/admin/carers/${id}/verification`, { status }).subscribe(() => this.ngOnInit());
  }
}
