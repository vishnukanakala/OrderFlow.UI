import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'  // available everywhere in the app (singleton)
})
export class ApiService {

  private baseUrl = 'http://localhost:5167/api';
  private token   = '';

  constructor(private http: HttpClient) {}

  // ── Auth ──────────────────────────────────────────
  login(username: string, password: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/auth/login`, { username, password });
  }

  setToken(token: string): void {
    this.token = token;
  }

  // Build Authorization header with JWT token
  private headers(): HttpHeaders {
    return new HttpHeaders({ Authorization: `Bearer ${this.token}` });
  }

  // ── Categories ────────────────────────────────────
  getCategories(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/categories`, { headers: this.headers() });
  }

  // ── Products ──────────────────────────────────────
  getProducts(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/products`, { headers: this.headers() });
  }

  // ── Orders ────────────────────────────────────────
  getOrders(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/orders`, { headers: this.headers() });
  }
}
