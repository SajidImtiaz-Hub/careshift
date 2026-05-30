import { Injectable, inject } from '@angular/core';
import { ApiService } from './api.service';

export interface CarerProfileDto {
  firstName?: string;
  lastName?: string;
  phone?: string;
  skills?: string[];
  city?: string;
  postcode?: string;
  availabilityNotes?: string;
  profileComplete?: boolean;
}

export interface ProviderProfileDto {
  organizationName?: string;
  contactName?: string;
  phone?: string;
  careSettingType?: string;
  city?: string;
  postcode?: string;
}

export interface ComplianceDocDto {
  id: string;
  type: string;
  status: string;
}

@Injectable({ providedIn: 'root' })
export class ProfilesService {
  private api = inject(ApiService);

  getCarer() {
    return this.api.get<CarerProfileDto>('/profiles/carer/me');
  }

  updateCarer(body: Record<string, unknown>) {
    return this.api.patch<CarerProfileDto>('/profiles/carer/me', body);
  }

  getProvider() {
    return this.api.get<ProviderProfileDto>('/profiles/provider/me');
  }

  updateProvider(body: Record<string, unknown>) {
    return this.api.patch<ProviderProfileDto>('/profiles/provider/me', body);
  }

  compliance() {
    return this.api.get<ComplianceDocDto[]>('/profiles/carer/compliance');
  }
}
