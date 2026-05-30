import { Routes } from '@angular/router';
import { AppShellComponent } from '../../shared/layouts/app-shell/app-shell.component';

const nav = [
  { label: 'Overview', path: '/admin' },
  { label: 'Pending carers', path: '/admin/carers' },
  { label: 'Pending providers', path: '/admin/providers' },
  { label: 'Shifts', path: '/admin/shifts' },
];

export const adminRoutes: Routes = [
  {
    path: '',
    component: AppShellComponent,
    data: { title: 'Admin', navItems: nav },
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./dashboard/admin-dashboard.component').then((m) => m.AdminDashboardComponent),
      },
      {
        path: 'carers',
        loadComponent: () =>
          import('./review/pending-carers.component').then((m) => m.PendingCarersComponent),
      },
      {
        path: 'providers',
        loadComponent: () =>
          import('./review/pending-providers.component').then((m) => m.PendingProvidersComponent),
      },
      {
        path: 'shifts',
        loadComponent: () =>
          import('./shifts/admin-shifts.component').then((m) => m.AdminShiftsComponent),
      },
    ],
  },
];
