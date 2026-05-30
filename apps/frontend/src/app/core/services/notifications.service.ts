import { Injectable, inject } from '@angular/core';
import { ApiService } from './api.service';

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class NotificationsService {
  private api = inject(ApiService);

  list() {
    return this.api.get<AppNotification[]>('/notifications');
  }

  unreadCount() {
    return this.api.get<{ count?: number } | number>('/notifications/unread-count');
  }
}
