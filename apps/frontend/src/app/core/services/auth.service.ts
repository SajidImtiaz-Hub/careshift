import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { UserRole } from '@care/shared';
import { tap } from 'rxjs';
import { ApiService } from './api.service';
import { AuthResponse, AuthUser, RegisterRequest } from '../models/auth.model';

const TOKEN_KEY = 'care_access_token';
const USER_KEY = 'care_user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private api = inject(ApiService);
  private router = inject(Router);

  private tokenSignal = signal<string | null>(this.readToken());
  private userSignal = signal<AuthUser | null>(this.readUser());

  readonly token = this.tokenSignal.asReadonly();
  readonly user = this.userSignal.asReadonly();
  readonly isLoggedIn = computed(() => !!this.tokenSignal());
  readonly role = computed(() => this.userSignal()?.role ?? null);

  login(email: string, password: string) {
    return this.api.post<AuthResponse>('/auth/login', { email, password }).pipe(
      tap((res) => this.setSession(res)),
    );
  }

  register(payload: RegisterRequest) {
    return this.api.post<AuthResponse>('/auth/register', payload).pipe(
      tap((res) => this.setSession(res)),
    );
  }

  logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this.tokenSignal.set(null);
    this.userSignal.set(null);
    this.router.navigate(['/login']);
  }

  refreshMe() {
    return this.api.get<AuthUser & { carerProfile?: unknown; providerProfile?: unknown }>('/auth/me');
  }

  redirectAfterLogin() {
    const role = this.role();
    if (role === UserRole.CARER) this.router.navigate(['/carer']);
    else if (role === UserRole.PROVIDER) this.router.navigate(['/provider']);
    else if (role === UserRole.ADMIN) this.router.navigate(['/admin']);
    else this.router.navigate(['/']);
  }

  private setSession(res: AuthResponse) {
    localStorage.setItem(TOKEN_KEY, res.accessToken);
    localStorage.setItem(USER_KEY, JSON.stringify(res.user));
    this.tokenSignal.set(res.accessToken);
    this.userSignal.set(res.user);
  }

  private readToken() {
    return localStorage.getItem(TOKEN_KEY);
  }

  private readUser(): AuthUser | null {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  }
}
