import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoadingService } from './core/services/loading-service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AsyncPipe],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  // ================= APP TITLE =================
  // Angular signal used for reactive state (not heavily used here but ready for dynamic title)
  protected readonly title = signal('employee-hr-dashboard-app');

  // ================= LOADING SERVICE =================
  // Inject global loading service to track API loading state
  private loader = inject(LoadingService);

  // Observable stream used in template with async pipe
  loading$ = this.loader.loading$;
}
