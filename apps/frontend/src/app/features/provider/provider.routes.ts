import { Routes } from '@angular/router';
import { AppShellComponent } from '../../shared/layouts/app-shell/app-shell.component';

const nav = [
  { label: 'Dashboard', path: '/provider' },
  { label: 'My shifts', path: '/provider/shifts' },
  { label: 'Post shift', path: '/provider/shifts/new' },
  { label: 'Profile', path: '/provider/profile' },
];

export const providerRoutes: Routes = [
  {
    path: '',
    component: AppShellComponent,
    data: { title: 'Provider', navItems: nav },
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./dashboard/provider-dashboard.component').then(
            (m) => m.ProviderDashboardComponent,
          ),
      },
      {
        path: 'shifts',
        loadComponent: () =>
          import('./shifts/provider-shifts.component').then((m) => m.ProviderShiftsComponent),
      },
      {
        path: 'shifts/new',
        loadComponent: () =>
          import('./shifts/create-shift.component').then((m) => m.CreateShiftComponent),
      },
      {
        path: 'shifts/:id/applicants',
        loadComponent: () =>
          import('./shifts/shift-applicants.component').then((m) => m.ShiftApplicantsComponent),
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./profile/provider-profile.component').then((m) => m.ProviderProfileComponent),
      },
    ],
  },
];
