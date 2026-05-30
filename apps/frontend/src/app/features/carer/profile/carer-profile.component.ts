import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CarerProfileDto, ProfilesService } from '../../../core/services/profiles.service';
import { ErrorStateComponent } from '../../../shared/components/error-state/error-state.component';
import { LoadingStateComponent } from '../../../shared/components/loading-state/loading-state.component';

@Component({
  selector: 'app-carer-profile',
  standalone: true,
  imports: [ReactiveFormsModule, LoadingStateComponent, ErrorStateComponent],
  template: `
    <h1 class="mb-4 text-2xl font-bold">Carer profile</h1>
    @if (loading()) {
      <app-loading-state />
    } @else {
      <form class="card max-w-xl space-y-4" [formGroup]="form" (ngSubmit)="save()">
        @if (saved()) {
          <p class="text-sm text-green-700">Profile saved.</p>
        }
        @if (error()) {
          <app-error-state [message]="error()!" />
        }
        <div class="grid gap-4 sm:grid-cols-2">
          <div>
            <label class="mb-1 block text-sm font-medium">First name</label>
            <input class="input-field" formControlName="firstName" />
          </div>
          <div>
            <label class="mb-1 block text-sm font-medium">Last name</label>
            <input class="input-field" formControlName="lastName" />
          </div>
        </div>
        <div>
          <label class="mb-1 block text-sm font-medium">Phone</label>
          <input class="input-field" formControlName="phone" />
        </div>
        <div>
          <label class="mb-1 block text-sm font-medium">Skills (comma-separated)</label>
          <input class="input-field" formControlName="skillsText" />
        </div>
        <div class="grid gap-4 sm:grid-cols-2">
          <div>
            <label class="mb-1 block text-sm font-medium">City</label>
            <input class="input-field" formControlName="city" />
          </div>
          <div>
            <label class="mb-1 block text-sm font-medium">Postcode</label>
            <input class="input-field" formControlName="postcode" />
          </div>
        </div>
        <div>
          <label class="mb-1 block text-sm font-medium">Availability notes</label>
          <textarea class="input-field" rows="3" formControlName="availabilityNotes"></textarea>
        </div>
        <button class="btn-primary" type="submit" [disabled]="form.invalid">Save profile</button>
      </form>

      <section class="mt-8">
        <h2 class="mb-3 text-lg font-semibold">Compliance documents</h2>
        <div class="grid gap-3 sm:grid-cols-2">
          @for (doc of compliance(); track doc.id) {
            <div class="card text-sm">
              <p class="font-medium">{{ doc.type }}</p>
              <p class="text-slate-500">Status: {{ doc.status }}</p>
              <p class="text-xs text-slate-400">Upload via API placeholder — file UI coming soon</p>
            </div>
          }
        </div>
      </section>
    }
  `,
})
export class CarerProfileComponent implements OnInit {
  private fb = inject(FormBuilder);
  private profiles = inject(ProfilesService);
  loading = signal(true);
  saved = signal(false);
  error = signal<string | null>(null);
  compliance = signal<{ id: string; type: string; status: string }[]>([]); // from ComplianceDocDto

  form = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    phone: [''],
    skillsText: ['', Validators.required],
    city: ['', Validators.required],
    postcode: ['', Validators.required],
    availabilityNotes: [''],
  });

  ngOnInit() {
    this.profiles.getCarer().subscribe({
      next: (p: CarerProfileDto) => {
        this.form.patchValue({
          firstName: p.firstName ?? '',
          lastName: p.lastName ?? '',
          phone: p.phone ?? '',
          skillsText: (p.skills ?? []).join(', '),
          city: p.city ?? '',
          postcode: p.postcode ?? '',
          availabilityNotes: p.availabilityNotes ?? '',
        });
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
    this.profiles.compliance().subscribe({
      next: (docs) => this.compliance.set(docs),
    });
  }

  save() {
    const v = this.form.getRawValue();
    this.profiles
      .updateCarer({
        firstName: v.firstName,
        lastName: v.lastName,
        phone: v.phone,
        skills: (v.skillsText ?? '').split(',').map((s) => s.trim()).filter(Boolean),
        city: v.city,
        postcode: v.postcode,
        availabilityNotes: v.availabilityNotes,
      })
      .subscribe({
        next: () => this.saved.set(true),
        error: () => this.error.set('Failed to save profile'),
      });
  }
}
