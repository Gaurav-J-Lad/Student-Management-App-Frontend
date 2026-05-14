import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  // ================= BASE API URL =================
  // Backend authentication endpoint (Spring Boot)

  private baseUrl = 'https://gaurav-lad-student-management-app-backend.onrender.com/api/auth';

  // ================= DEPENDENCY INJECTION =================

  private http = inject(HttpClient);

  // =========================================================
  // REGISTER USER
  // Sends registration data to backend
  // =========================================================

  register(data: any) {
    return this.http.post(`${this.baseUrl}/register`, data);
  }

  // =========================================================
  // LOGIN USER
  // Sends login credentials to backend
  // =========================================================

  login(data: any) {
    return this.http.post(`${this.baseUrl}/login`, data);
  }

  // =========================================================
  // STORE USER IN LOCAL STORAGE
  // Used after successful login
  // =========================================================

  setUser(user: any) {
    localStorage.setItem('user', JSON.stringify(user));
  }

  // =========================================================
  // GET LOGGED-IN USER
  // Reads user from local storage
  // =========================================================

  getUser() {
    return JSON.parse(localStorage.getItem('user') || '{}');
  }

  // =========================================================
  // LOGOUT USER
  // Clears session data from browser
  // =========================================================

  logout() {
    localStorage.removeItem('user');
  }
}
