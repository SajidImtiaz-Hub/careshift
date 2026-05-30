import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProfilesService, ProviderProfileDto } from '../../../core/services/profiles.service';

@Component({
  selector: 'app-provider-profile',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <h1 class="mb-4 text-2xl font-bold">Provider profile</h1>
    <form class="card max-w-xl space-y-4" [formGroup]="form" (ngSubmit)="save()">
      @if (saved()) {
        <p class="text-sm text-green-700">Saved.</p>
      }
      <div>
        <label class="mb-1 block text-sm font-medium">Organization name</label>
        <input class="input-field" formControlName="organizationName" />
      </div>
      <div>
        <label class="mb-1 block text-sm font-medium">Contact person</label>
        <input class="input-field" formControlName="contactName" />
      </div>
      <div>
        <label class="mb-1 block text-sm font-medium">Phone</label>
        <input class="input-field" formControlName="phone" />
      </div>
      <div>
        <label class="mb-1 block text-sm font-medium">Care setting</label>
        <select class="input-field" formControlName="careSettingType">
          <option value="CARE_HOME">Care home</option>
          <option value="DOMICILIARY">Domiciliary</option>
          <option value="HOSPITAL">Hospital</option>
          <option value="OTHER">Other</option>
        </select>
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
      <button class="btn-primary" type="submit">Save</button>
    </form>
  `,
})
export class ProviderProfileComponent implements OnInit {
  private fb = inject(FormBuilder);
  private profiles = inject(ProfilesService);
  saved = signal(false);

  form = this.fb.group({
    organizationName: ['', Validators.required],
    contactName: ['', Validators.required],
    phone: [''],
    careSettingType: ['CARE_HOME'],
    city: ['', Validators.required],
    postcode: ['', Validators.required],
  });

  ngOnInit() {
    this.profiles.getProvider().subscribe({
      next: (p: ProviderProfileDto) => this.form.patchValue(p),
    });
  }

  save() {
    this.profiles.updateProvider(this.form.getRawValue() as Record<string, unknown>).subscribe({
      next: () => this.saved.set(true),
    });
  }
}
