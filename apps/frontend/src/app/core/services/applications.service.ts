import { Injectable, inject } from '@angular/core';
import { ShiftApplication } from '../models/shift.model';
import { ApiService } from './api.service';

@Injectable({ providedIn: 'root' })
export class ApplicationsService {
  private api = inject(ApiService);

  mine() {
    return this.api.get<ShiftApplication[]>('/applications/mine');
  }

  forShift(shiftId: string) {
    return this.api.get<ShiftApplication[]>(`/applications/shifts/${shiftId}`);
  }

  apply(shiftId: string, message?: string) {
    return this.api.post<ShiftApplication>(`/applications/shifts/${shiftId}`, { message });
  }

  updateStatus(id: string, status: string) {
    return this.api.patch<ShiftApplication>(`/applications/${id}/status`, { status });
  }

  confirm(shiftId: string, carerId: string) {
    return this.api.post(`/applications/shifts/${shiftId}/confirm/${carerId}`);
  }
}
