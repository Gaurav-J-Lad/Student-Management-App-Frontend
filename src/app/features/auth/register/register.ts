import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, Validators, FormControl, FormGroup } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth-service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css'],
})
export class Register {
  // ================= REGISTER FORM =================
  registerForm = new FormGroup({
    username: new FormControl('', [Validators.required, Validators.minLength(3)]),
    password: new FormControl('', [Validators.required, Validators.minLength(4)]),
  });

  // ================= DEPENDENCIES =================
  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  // ================= REGISTER FUNCTION =================
  register() {
    // validate form before API call
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    // call backend register API
    this.authService.register(this.registerForm.value).subscribe({
      next: () => {
        alert('Registration successful'); // success message
        this.router.navigate(['/login']); // redirect to login
      },

      error: (err) => {
        alert('Registration failed'); // error message
        console.log(err); // debug log
      },
    });
  }
}
