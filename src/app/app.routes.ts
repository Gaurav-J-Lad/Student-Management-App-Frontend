import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { roleGuard } from './core/guards/role-guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login').then((m) => m.Login),
  },

  {
    path: 'register',
    loadComponent: () => import('./features/auth/register/register').then((m) => m.Register),
  },

  // ADMIN DASHBOARD
  {
    path: 'admin-dashboard',
    canActivate: [authGuard],
    canActivateChild: [roleGuard],
    data: { role: 'ADMIN' },

    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/admin/admin-dashboard/admin-dashboard').then((m) => m.AdminDashboard),
      },
    ],
  },

  //  STUDENT DASHBOARD
  {
    path: 'student-dashboard',
    canActivate: [authGuard],
    canActivateChild: [roleGuard],
    data: { role: 'STUDENT' },

    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/student/student-dashboard/student-dashboard').then(
            (m) => m.StudentDashboard,
          ),
      },
    ],
  },

  // redirect root to login
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // 404 Page
  {
    path: '**',
    loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFound),
  },
];
