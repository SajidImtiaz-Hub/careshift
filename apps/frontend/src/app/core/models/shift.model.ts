export interface Shift {
  id: string;
  title: string;
  careType: string;
  shiftDate: string;
  startTime: string;
  endTime: string;
  hourlyRate: number | string;
  location: string;
  urgency: string;
  notes?: string;
  requirements?: string;
  status: string;
  hoursEstimated?: number | string;
  provider?: {
    organizationName?: string;
    city?: string;
    careSettingType?: string;
  };
  _count?: { applications: number };
  applications?: ShiftApplication[];
  booking?: unknown;
  payment?: unknown;
}

export interface ShiftApplication {
  id: string;
  shiftId: string;
  carerId: string;
  message?: string;
  status: string;
  createdAt: string;
  shift?: Shift;
  carer?: {
    id: string;
    firstName?: string;
    lastName?: string;
    skills?: string[];
    verificationStatus?: string;
  };
}
