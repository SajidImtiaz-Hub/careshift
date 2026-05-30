import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ShiftApplication } from '../../../core/models/shift.model';
import { ApplicationsService } from '../../../core/services/applications.service';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';
import { LoadingStateComponent } from '../../../shared/components/loading-state/loading-state.component';

@Component({
  selector: 'app-shift-applicants',
  standalone: true,
  imports: [RouterLink, LoadingStateComponent, EmptyStateComponent],
  template: `
    <a routerLink="/provider/shifts" class="text-sm text-brand-600">← Back to shifts</a>
    <h1 class="mt-2 text-2xl font-bold">Applicants</h1>
    @if (loading()) {
      <app-loading-state />
    } @else if (!applicants().length) {
      <app-empty-state title="No applicants yet" description="Carers will appear here when they apply." />
    } @else {
      <div class="mt-4 space-y-3">
        @for (app of applicants(); track app.id) {
          <div class="card">
            <p class="font-semibold">
              {{ app.carer?.firstName }} {{ app.carer?.lastName }}
              <span class="ml-2 text-xs font-normal text-slate-500">{{ app.status }}</span>
            </p>
            <p class="text-sm text-slate-600">{{ (app.carer?.skills || []).join(', ') }}</p>
            @if (app.message) {
              <p class="mt-2 text-sm italic text-slate-500">"{{ app.message }}"</p>
            }
            <div class="mt-3 flex flex-wrap gap-2">
              <button class="btn-secondary text-sm" (click)="shortlist(app.id)">Shortlist</button>
              <button class="btn-primary text-sm" (click)="confirm(app)">Confirm booking</button>
              <button class="btn-secondary text-sm" (click)="reject(app.id)">Reject</button>
            </div>
          </div>
        }
      </div>
    }
  `,
})
export class ShiftApplicantsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private applications = inject(ApplicationsService);
  loading = signal(true);
  applicants = signal<ShiftApplication[]>([]);
  shiftId = '';

  ngOnInit() {
    this.shiftId = this.route.snapshot.paramMap.get('id')!;
    this.applications.forShift(this.shiftId).subscribe({
      next: (data) => {
        this.applicants.set(data);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  shortlist(id: string) {
    this.applications.updateStatus(id, 'SHORTLISTED').subscribe(() => this.ngOnInit());
  }

  reject(id: string) {
    this.applications.updateStatus(id, 'REJECTED').subscribe(() => this.ngOnInit());
  }

  confirm(app: ShiftApplication) {
    this.applications.confirm(this.shiftId, app.carerId).subscribe(() => this.ngOnInit());
  }
}
