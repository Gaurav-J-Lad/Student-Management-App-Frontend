import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, Validators, FormControl, FormGroup } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth-service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class Login {
  // ================= LOGIN FORM =================
  loginForm = new FormGroup({
    username: new FormControl('', [Validators.required, Validators.minLength(3)]),
    password: new FormControl('', [Validators.required, Validators.minLength(4)]),
  });

  // ================= DEPENDENCIES =================
  private authService = inject(AuthService);
  private router = inject(Router);

  // ================= LOGIN FUNCTION =================
  login() {
    // validate form before API call
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    // call backend login API
    this.authService.login(this.loginForm.value).subscribe({
      next: (res: any) => {
        // store logged-in user in localStorage
        this.authService.setUser(res);

        // ================= ROLE BASED NAVIGATION =================
        if (res.role?.roleName === 'ADMIN') {
          this.router.navigate(['/admin-dashboard']); // admin landing page
        } else {
          this.router.navigate(['/student-dashboard']); // student landing page
        }
      },

      error: (err) => {
        alert('Invalid credentials'); // show error to user
        console.log(err); // debug log
      },
    });
  }
}
