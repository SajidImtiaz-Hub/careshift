import { Component, OnInit, inject, signal } from '@angular/core';
import { ApiService } from '../../../core/services/api.service';
import { LoadingStateComponent } from '../../../shared/components/loading-state/loading-state.component';

@Component({
  selector: 'app-pending-providers',
  standalone: true,
  imports: [LoadingStateComponent],
  template: `
    <h1 class="mb-4 text-2xl font-bold">Pending providers</h1>
    @if (loading()) {
      <app-loading-state />
    } @else {
      <div class="space-y-3">
        @for (p of providers(); track p.id) {
          <div class="card flex flex-wrap justify-between gap-2 text-sm">
            <div>
              <p class="font-semibold">{{ p.organizationName }}</p>
              <p class="text-slate-500">{{ p.user?.email }}</p>
            </div>
            <div class="flex gap-2">
              <button class="btn-primary text-sm" (click)="verify(p.id, 'VERIFIED')">Verify</button>
              <button class="btn-secondary text-sm" (click)="verify(p.id, 'REJECTED')">Reject</button>
            </div>
          </div>
        }
      </div>
    }
  `,
})
export class PendingProvidersComponent implements OnInit {
  private api = inject(ApiService);
  loading = signal(true);
  providers = signal<{ id: string; organizationName?: string; user?: { email: string } }[]>([]);

  ngOnInit() {
    this.api.get('/admin/providers/pending').subscribe({
      next: (data) => {
        this.providers.set(data as never);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  verify(id: string, status: string) {
    this.api.patch(`/admin/providers/${id}/verification`, { status }).subscribe(() => this.ngOnInit());
  }
}
