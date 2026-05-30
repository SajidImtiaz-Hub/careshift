import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-loading-state',
  standalone: true,
  template: `<p class="py-8 text-center text-sm text-slate-500">{{ message }}</p>`,
})
export class LoadingStateComponent {
  @Input() message = 'Loading...';
}
