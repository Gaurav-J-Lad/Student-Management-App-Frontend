import { CommonModule, TitleCasePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth-service';

@Component({
  selector: 'app-student-dashboard',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TitleCasePipe],
  templateUrl: './student-dashboard.html',
  styleUrls: ['./student-dashboard.css'],
})
export class StudentDashboard {
  // ================= USER DATA =================
  // Logged in user object
  user: any = {};

  // ================= DEPENDENCIES =================
  private authService = inject(AuthService);
  private router = inject(Router);

  // ================= INITIALIZATION =================
  constructor() {
    // Get logged in user from local storage
    this.user = this.authService.getUser();

    console.log('Logged User:', this.user);
  }

  // ================= LOGOUT =================
  logout() {
    // clear authentication data
    localStorage.removeItem('token');
    localStorage.removeItem('user');

    // redirect to login page
    this.router.navigate(['/login']);
  }
}
