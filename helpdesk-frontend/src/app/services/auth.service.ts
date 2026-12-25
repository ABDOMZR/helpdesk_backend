import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API } from '../api';
import { User } from '../models/helpdesk';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  token = signal('');
  user = signal<User | null>(null);

  login(data: { email: string; password: string }) {
    return this.http.post<{ token: string }>(API + '/auth/login', data);
  }

  me() {
    return this.http.get<User>(API + '/auth/me');
  }

  logout() {
    this.token.set('');
    this.user.set(null);
  }
}
