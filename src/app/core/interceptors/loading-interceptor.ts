import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize } from 'rxjs';
import { LoadingService } from '../services/loading-service';

// ================= LOADING INTERCEPTOR =================
// Automatically shows and hides a global loader
// during every HTTP request

export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
  // Inject LoadingService to control UI loader state
  const loader = inject(LoadingService);

  // =========================================================
  // START LOADER BEFORE REQUEST
  // =========================================================
  loader.show();

  return next(req).pipe(
    // =========================================================
    // STOP LOADER AFTER REQUEST COMPLETES (success or error)
    // finalize() ensures it always runs
    // =========================================================
    finalize(() => loader.hide()),
  );
};
