import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="min-h-screen bg-gradient-to-b from-brand-50 to-white">
      <header class="mx-auto flex max-w-6xl items-center justify-between px-4 py-6">
        <span class="text-xl font-bold text-brand-700">CareShift</span>
        <div class="flex gap-3">
          <a routerLink="/login" class="btn-secondary">Log in</a>
          <a routerLink="/signup" class="btn-primary">Get started</a>
        </div>
      </header>
      <section class="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 class="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Book care staff directly. No agency markup.
        </h1>
        <p class="mt-6 text-lg text-slate-600">
          UK care providers post open shifts. Verified carers apply and get confirmed — with a
          simple 5% platform fee on completed bookings.
        </p>
        <div class="mt-10 flex flex-wrap justify-center gap-4">
          <a routerLink="/signup" [queryParams]="{ role: 'PROVIDER' }" class="btn-primary"
            >I'm a care provider</a
          >
          <a routerLink="/signup" [queryParams]="{ role: 'CARER' }" class="btn-secondary"
            >I'm a carer</a
          >
        </div>
      </section>
      <section class="mx-auto grid max-w-5xl gap-6 px-4 pb-20 md:grid-cols-3">
        <div class="card">
          <h3 class="font-semibold">Post shifts fast</h3>
          <p class="mt-2 text-sm text-slate-600">Urgent or planned cover for homes, hospitals, and domiciliary care.</p>
        </div>
        <div class="card">
          <h3 class="font-semibold">Apply in minutes</h3>
          <p class="mt-2 text-sm text-slate-600">Carers browse open shifts and apply with one profile.</p>
        </div>
        <div class="card">
          <h3 class="font-semibold">Built for UK compliance</h3>
          <p class="mt-2 text-sm text-slate-600">DBS, right to work, and training document structure from day one.</p>
        </div>
      </section>
    </div>
  `,
})
export class LandingComponent {}
