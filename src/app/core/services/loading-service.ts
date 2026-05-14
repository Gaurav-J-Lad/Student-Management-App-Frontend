import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

// ================= LOADING SERVICE =================
// Manages global loading state for the application
// Used by interceptors or components to show/hide loader UI

@Injectable({
  providedIn: 'root',
})
export class LoadingService {
  // =========================================================
  // LOADING STATE STREAM
  // Emits true/false values for UI spinner control
  // =========================================================
  private loading = new BehaviorSubject<boolean>(false);

  // Observable exposed to components
  loading$ = this.loading.asObservable();

  // =========================================================
  // SHOW LOADER
  // Sets loading state to true
  // =========================================================
  show() {
    this.loading.next(true);
  }

  // =========================================================
  // HIDE LOADER
  // Sets loading state to false
  // =========================================================
  hide() {
    this.loading.next(false);
  }
}
