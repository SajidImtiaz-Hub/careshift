import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

export interface NavItem {
  label: string;
  path: string;
}

@Component({
  selector: 'app-app-shell',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="min-h-screen lg:flex">
      <aside
        class="border-b border-slate-200 bg-white lg:fixed lg:inset-y-0 lg:z-10 lg:flex lg:w-64 lg:flex-col lg:border-r lg:border-b-0"
      >
        <div class="flex h-14 items-center border-b border-slate-200 px-4">
          <span class="font-semibold text-brand-700">{{ title() }}</span>
        </div>
        <nav class="flex gap-1 overflow-x-auto p-3 lg:flex-col lg:overflow-visible">
          @for (item of navItems(); track item.path) {
            <a
              [routerLink]="item.path"
              routerLinkActive="bg-brand-50 text-brand-700"
              class="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
              >{{ item.label }}</a
            >
          }
        </nav>
        <div class="mt-auto hidden border-t border-slate-200 p-4 lg:block">
          <p class="truncate text-xs text-slate-500">{{ auth.user()?.email }}</p>
          <button type="button" class="btn-secondary mt-2 w-full" (click)="auth.logout()">
            Sign out
          </button>
        </div>
      </aside>
      <div class="lg:pl-64 lg:flex-1">
        <header class="sticky top-0 z-10 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur lg:hidden">
          <div class="flex items-center justify-between">
            <span class="font-semibold">{{ title() }}</span>
            <button type="button" class="text-sm text-brand-600" (click)="auth.logout()">Sign out</button>
          </div>
        </header>
        <main class="p-4 lg:p-8">
          <router-outlet />
        </main>
      </div>
    </div>
  `,
})
export class AppShellComponent {
  private route = inject(ActivatedRoute);
  auth = inject(AuthService);

  title = () => (this.route.snapshot.data['title'] as string) ?? 'CareShift';
  navItems = () => (this.route.snapshot.data['navItems'] as NavItem[]) ?? [];
}
