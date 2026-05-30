import { Routes } from '@angular/router';
import { AppShellComponent } from '../../shared/layouts/app-shell/app-shell.component';

const nav = [
  { label: 'Dashboard', path: '/carer' },
  { label: 'Browse shifts', path: '/carer/shifts' },
  { label: 'My applications', path: '/carer/applications' },
  { label: 'Profile', path: '/carer/profile' },
];

export const carerRoutes: Routes = [
  {
    path: '',
    component: AppShellComponent,
    data: { title: 'Carer', navItems: nav },
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./dashboard/carer-dashboard.component').then((m) => m.CarerDashboardComponent),
      },
      {
        path: 'shifts',
        loadComponent: () =>
          import('./shifts/shift-list.component').then((m) => m.ShiftListComponent),
      },
      {
        path: 'shifts/:id',
        loadComponent: () =>
          import('./shifts/shift-detail.component').then((m) => m.ShiftDetailComponent),
      },
      {
        path: 'applications',
        loadComponent: () =>
          import('./applications/my-applications.component').then(
            (m) => m.MyApplicationsComponent,
          ),
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./profile/carer-profile.component').then((m) => m.CarerProfileComponent),
      },
    ],
  },
];
