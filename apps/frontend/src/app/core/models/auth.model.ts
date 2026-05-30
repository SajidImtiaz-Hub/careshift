import { UserRole } from '@care/shared';

export interface AuthUser {
  id: string;
  email: string;
  role: UserRole;
  profileId?: string;
}

export interface AuthResponse {
  accessToken: string;
  user: AuthUser;
}

export interface RegisterRequest {
  email: string;
  password: string;
  role: UserRole.CARER | UserRole.PROVIDER;
}
