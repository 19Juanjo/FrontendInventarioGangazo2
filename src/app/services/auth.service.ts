import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { JwtPayload, LoginRequest, LoginResponse, MessageResponse, RefreshTokenResponse, RegisterRequest } from '../models/auth';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly API_URL = 'http://localhost:9090/auth';

 constructor(private http: HttpClient, private router: Router) {}

  register(data: RegisterRequest): Observable<MessageResponse> {
    return this.http.post<MessageResponse>(`${this.API_URL}/register`, data);
  }

  login(data: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.API_URL}/login`, data).pipe(
      tap(res => {
        if (res.jwt) localStorage.setItem('token', res.jwt);
      })
    );
  }

  refreshToken(): Observable<RefreshTokenResponse> {
    return this.http.get<RefreshTokenResponse>(`${this.API_URL}/refreshToken`).pipe(
      tap(res => {
        if (res.jwt) localStorage.setItem('token', res.jwt);
      })
    );
  }

  logout(): void {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  getPayload(): JwtPayload | null {
    const token = this.getToken();
    if (!token) return null;
    try {
      return jwtDecode<JwtPayload>(token);
    } catch {
      return null;
    }
  }

  getRolId(): number | null {
    return this.getPayload()?.rolId ?? null;
  }

  getUserId(): number | null {
    return this.getPayload()?.userId ?? null;
  }

  getUsername(): string | null {
    return this.getPayload()?.sub ?? null;
  }

  isAdmin(): boolean {
    return this.getRolId() === 1;
  }

  isCliente(): boolean {
    return this.getRolId() === 2;
  }
}

