import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-error-state',
  standalone: true,
  template: `
    <div class="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
      {{ message }}
    </div>
  `,
})
export class ErrorStateComponent {
  @Input() message = 'Something went wrong.';
}
