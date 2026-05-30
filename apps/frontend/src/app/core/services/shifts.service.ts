import { Injectable, inject } from '@angular/core';
import { Shift } from '../models/shift.model';
import { ApiService } from './api.service';

@Injectable({ providedIn: 'root' })
export class ShiftsService {
  private api = inject(ApiService);

  listOpen() {
    return this.api.get<Shift[]>('/shifts');
  }

  get(id: string) {
    return this.api.get<Shift>(`/shifts/${id}`);
  }

  providerMine() {
    return this.api.get<Shift[]>('/shifts/provider/mine');
  }

  create(payload: Record<string, unknown>) {
    return this.api.post<Shift>('/shifts', payload);
  }

  publish(id: string) {
    return this.api.post<Shift>(`/shifts/${id}/publish`);
  }
}
