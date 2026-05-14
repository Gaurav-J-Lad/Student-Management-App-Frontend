import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth-service';

export const roleGuard: CanActivateFn = (route, state) => {
  // ================= DEPENDENCY INJECTION =================
  // Using Angular functional inject() API (Angular 15+ / 20 style)

  const auth = inject(AuthService);
  const router = inject(Router);

  // ================= GET CURRENT USER =================
  // Retrieve logged-in user data from localStorage

  const user = auth.getUser();

  // ================= REQUIRED ROLE FROM ROUTE =================
  // Role is passed via route configuration (route.data.role)

  const role = route.data['role'];

  // =========================================================
  // ROLE AUTHORIZATION CHECK
  // =========================================================

  // Allow access only if user role matches required route role
  if (user?.role?.roleName === role) {
    return true;
  }

  // If role mismatch → redirect to login page
  router.navigate(['/login']);
  return false;
};
