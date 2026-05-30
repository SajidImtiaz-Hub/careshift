import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { ErrorStateComponent } from '../../../shared/components/error-state/error-state.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, ErrorStateComponent],
  template: `
    <div class="flex min-h-screen items-center justify-center px-4">
      <form class="card w-full max-w-md space-y-4" [formGroup]="form" (ngSubmit)="submit()">
        <h1 class="text-xl font-semibold">Sign in</h1>
        @if (error()) {
          <app-error-state [message]="error()!" />
        }
        <div>
          <label class="mb-1 block text-sm font-medium">Email</label>
          <input class="input-field" type="email" formControlName="email" />
        </div>
        <div>
          <label class="mb-1 block text-sm font-medium">Password</label>
          <input class="input-field" type="password" formControlName="password" />
        </div>
        <button class="btn-primary w-full" type="submit" [disabled]="form.invalid || loading()">
          {{ loading() ? 'Signing in...' : 'Sign in' }}
        </button>
        <p class="text-center text-sm text-slate-600">
          No account?
          <a routerLink="/signup" class="font-medium text-brand-600">Create one</a>
        </p>
      </form>
    </div>
  `,
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  loading = signal(false);
  error = signal<string | null>(null);

  form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
  });

  submit() {
    if (this.form.invalid) return;
    this.loading.set(true);
    this.error.set(null);
    const { email, password } = this.form.getRawValue();
    this.auth.login(email, password).subscribe({
      next: () => {
        this.loading.set(false);
        this.auth.redirectAfterLogin();
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(err?.error?.error?.message ?? 'Login failed');
      },
    });
  }
}
