// src/app/core/auth.service.ts
import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

import jwt_decode, { jwtDecode } from 'jwt-decode';
import { Observable } from 'rxjs';

export interface DecodedToken {
 sub: string;
  exp: number;
  iat: number;

  // Optional: present in some tokens
  role?: string;

  // Optional: if backend returns it
  authorities?: string[];

  //Actual structure in your case
  roles?: {
    authority: string;
  }[];
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private baseUrl = 'http://localhost:8080/api/auth';
  private tokenKey = 'bookeasy-token';
  
  loggedIn = signal<boolean>(this.hasToken());

  constructor(private http: HttpClient, private router: Router) {}

  login(credentials: { email: string; password: string }) {
    return this.http.post<{ token: string }>(`${this.baseUrl}/login`, credentials);
  }

  register(payload: { username: string; email: string; password: string }) {
    return this.http.post(`${this.baseUrl}/register`, payload);
  }

  forgotPassword(email: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/forgot-password`, { email });
  }
  
  resetPassword(token: string, newPassword: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/reset-password`, { 
      token, 
      newPassword 
    });
  }

  setToken(token: string) {
    const cleanToken = token.replace(/^"|"$/g, ''); // removes leading/trailing quotes
    localStorage.setItem(this.tokenKey, cleanToken);
    this.loggedIn.set(true);
  }

    getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

   // Decode and return token payload
  getDecodedToken(): DecodedToken | null {
    const token = this.getToken();
    if (token) {
      try {
        return jwtDecode<DecodedToken>(token);
      } catch (error) {
        console.error('Invalid token', error);
        return null;
      }
    }
    return null;
  }

    // Extract role
getUserRole(): string | null {
  const decoded = this.getDecodedToken();

  // 1. Format: { role: 'admin' }
  if (decoded?.role) return decoded.role;

  // 2. Format: { authorities: ['ROLE_ADMIN'] }
  if (decoded?.authorities && decoded.authorities.length > 0) {
    return decoded.authorities[0].replace('ROLE_', '').toLowerCase();
  }

  // ✅ 3. Format: { roles: [{ authority: 'ROLE_ADMIN' }] }
  if (decoded?.roles && decoded.roles.length > 0 && decoded.roles[0].authority) {
    return decoded.roles[0].authority.replace('ROLE_', '');
  }

  return null;
}

  logout() {
    localStorage.removeItem(this.tokenKey);
    this.loggedIn.set(false);
    this.router.navigate(['/login']);
  }

  private hasToken(): boolean {
    return !!localStorage.getItem(this.tokenKey);
  }
}
