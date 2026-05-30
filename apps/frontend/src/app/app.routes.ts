import { Routes } from '@angular/router';
import { UserRole } from '@care/shared';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/public/landing/landing.component').then((m) => m.LandingComponent),
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/public/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'signup',
    loadComponent: () =>
      import('./features/public/signup/signup.component').then((m) => m.SignupComponent),
  },
  {
    path: 'carer',
    canActivate: [authGuard, roleGuard([UserRole.CARER])],
    loadChildren: () =>
      import('./features/carer/carer.routes').then((m) => m.carerRoutes),
  },
  {
    path: 'provider',
    canActivate: [authGuard, roleGuard([UserRole.PROVIDER])],
    loadChildren: () =>
      import('./features/provider/provider.routes').then((m) => m.providerRoutes),
  },
  {
    path: 'admin',
    canActivate: [authGuard, roleGuard([UserRole.ADMIN])],
    loadChildren: () =>
      import('./features/admin/admin.routes').then((m) => m.adminRoutes),
  },
  { path: '**', redirectTo: '' },
];
