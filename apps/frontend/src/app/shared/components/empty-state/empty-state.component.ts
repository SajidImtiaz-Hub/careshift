import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  template: `
    <div class="card py-10 text-center">
      <h3 class="text-base font-semibold text-slate-800">{{ title }}</h3>
      <p class="mt-2 text-sm text-slate-500">{{ description }}</p>
    </div>
  `,
})
export class EmptyStateComponent {
  @Input() title = 'Nothing here yet';
  @Input() description = 'Check back later.';
}
