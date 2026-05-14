import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth-service';

export const authGuard: CanActivateFn = (route, state) => {
  // ================= DEPENDENCY INJECTION =================
  // Using Angular 20 functional inject() API

  const auth = inject(AuthService);
  const router = inject(Router);

  // ================= GET CURRENT USER =================
  // Fetch logged-in user from localStorage

  const user = auth.getUser();

  // ================= REQUIRED ROLE FROM ROUTE =================
  // Role is defined in route data (e.g., ADMIN / STUDENT)

  const role = route.data['role'];

  // =========================================================
  // AUTHORIZATION CHECK
  // =========================================================

  // Allow access only if user role matches route role
  if (user?.role?.roleName === role) {
    return true;
  }

  // If unauthorized → redirect to login page
  router.navigate(['/login']);
  return false;
};
