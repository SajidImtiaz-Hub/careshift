import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Shift } from '../../../core/models/shift.model';
import { ShiftsService } from '../../../core/services/shifts.service';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';
import { LoadingStateComponent } from '../../../shared/components/loading-state/loading-state.component';

@Component({
  selector: 'app-provider-shifts',
  standalone: true,
  imports: [RouterLink, LoadingStateComponent, EmptyStateComponent],
  template: `
    <div class="mb-4 flex items-center justify-between">
      <h1 class="text-2xl font-bold">My shifts</h1>
      <a routerLink="/provider/shifts/new" class="btn-primary">Post shift</a>
    </div>
    @if (loading()) {
      <app-loading-state />
    } @else if (!shifts().length) {
      <app-empty-state title="No shifts" description="Post a shift to get started." />
    } @else {
      <div class="space-y-3">
        @for (shift of shifts(); track shift.id) {
          <div class="card flex flex-wrap justify-between gap-2">
            <div>
              <p class="font-semibold">{{ shift.title }}</p>
              <p class="text-sm text-slate-500">{{ shift.status }} · {{ shift._count?.applications ?? 0 }} applicants</p>
            </div>
            <div class="flex gap-2">
              @if (shift.status === 'DRAFT') {
                <button class="btn-secondary text-sm" (click)="publish(shift.id)">Publish</button>
              }
              <a [routerLink]="['/provider/shifts', shift.id, 'applicants']" class="btn-primary text-sm"
                >Applicants</a
              >
            </div>
          </div>
        }
      </div>
    }
  `,
})
export class ProviderShiftsComponent implements OnInit {
  private shiftsService = inject(ShiftsService);
  loading = signal(true);
  shifts = signal<Shift[]>([]);

  ngOnInit() {
    this.shiftsService.providerMine().subscribe({
      next: (data) => {
        this.shifts.set(data);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  publish(id: string) {
    this.shiftsService.publish(id).subscribe({
      next: () => this.ngOnInit(),
    });
  }
}
