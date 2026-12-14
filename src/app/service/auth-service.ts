import { computed, inject, Service, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { map, Observable, tap } from 'rxjs';
import { AuthState, RegisterData, Role } from '../models/auth';

const STORAGE_KEY = 'auth';

interface AuthResponse {
  'jwt-token': string;
  role: Role;
  username: string;
}

@Service()
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

  private state = signal<AuthState | null>(this.readStored());

  readonly user = this.state.asReadonly();
  readonly token = computed(() => this.state()?.token ?? null);

  login(username: string, password: string): Observable<AuthState> {
    return this.authRequest('/api/auth/login', { username, password });
  }

  register(data: RegisterData): Observable<AuthState> {
    return this.authRequest('/api/auth/register', data);
  }

  logout(): void {
    this.state.set(null);
    localStorage.removeItem(STORAGE_KEY);
    this.router.navigate(['/login']);
  }

  homeRoute(role: Role): string {
    switch (role) {
      case 'ROLE_ADMIN':
        return '/admin';
      case 'ROLE_TEACHER':
        return '/teacher';
      default:
        return '/student';
    }
  }

  private authRequest(url: string, body: object): Observable<AuthState> {
    return this.http.post<AuthResponse>(url, body).pipe(
      map(res => ({ token: res['jwt-token'], role: res.role, username: res.username })),
      tap(state => {
        this.state.set(state);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      })
    );
  }

  private readStored(): AuthState | null {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return null;
      }
      const state = JSON.parse(raw) as AuthState;
      return this.isExpired(state.token) ? null : state;
    } catch {
      return null;
    }
  }

  private isExpired(token: string): boolean {
    try {
      const payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      const exp = JSON.parse(atob(payload)).exp as number | undefined;
      return !!exp && exp * 1000 < Date.now();
    } catch {
      return true;
    }
  }
}
