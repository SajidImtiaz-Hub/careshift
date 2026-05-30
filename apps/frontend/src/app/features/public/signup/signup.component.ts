import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { UserRole } from '@care/shared';
import { AuthService } from '../../../core/services/auth.service';
import { ErrorStateComponent } from '../../../shared/components/error-state/error-state.component';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, ErrorStateComponent],
  template: `
    <div class="flex min-h-screen items-center justify-center px-4 py-10">
      <form class="card w-full max-w-md space-y-4" [formGroup]="form" (ngSubmit)="submit()">
        <h1 class="text-xl font-semibold">Create account</h1>
        @if (error()) {
          <app-error-state [message]="error()!" />
        }
        <div>
          <label class="mb-1 block text-sm font-medium">I am a</label>
          <select class="input-field" formControlName="role">
            <option [value]="roles.CARER">Carer</option>
            <option [value]="roles.PROVIDER">Care provider</option>
          </select>
        </div>
        <div>
          <label class="mb-1 block text-sm font-medium">Email</label>
          <input class="input-field" type="email" formControlName="email" />
        </div>
        <div>
          <label class="mb-1 block text-sm font-medium">Password</label>
          <input class="input-field" type="password" formControlName="password" />
          <p class="mt-1 text-xs text-slate-500">Minimum 8 characters</p>
        </div>
        <button class="btn-primary w-full" type="submit" [disabled]="form.invalid || loading()">
          {{ loading() ? 'Creating...' : 'Create account' }}
        </button>
        <p class="text-center text-sm text-slate-600">
          Already registered?
          <a routerLink="/login" class="font-medium text-brand-600">Sign in</a>
        </p>
      </form>
    </div>
  `,
})
export class SignupComponent implements OnInit {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private route = inject(ActivatedRoute);
  roles = UserRole;
  loading = signal(false);
  error = signal<string | null>(null);

  form = this.fb.nonNullable.group({
    role: [UserRole.CARER as UserRole.CARER | UserRole.PROVIDER, Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
  });

  ngOnInit() {
    const role = this.route.snapshot.queryParamMap.get('role');
    if (role === UserRole.PROVIDER || role === UserRole.CARER) {
      this.form.patchValue({ role });
    }
  }

  submit() {
    if (this.form.invalid) return;
    this.loading.set(true);
    this.error.set(null);
    this.auth.register(this.form.getRawValue()).subscribe({
      next: () => {
        this.loading.set(false);
        this.auth.redirectAfterLogin();
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(err?.error?.error?.message ?? 'Registration failed');
      },
    });
  }
}
