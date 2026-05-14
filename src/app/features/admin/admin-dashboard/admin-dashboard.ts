import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AdminService } from '../../../core/services/admin-service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './admin-dashboard.html',
  styleUrls: ['./admin-dashboard.css'],
})
export class AdminDashboard {
  // ================= DEPENDENCIES =================
  private adminService = inject(AdminService);
  private router = inject(Router);

  // ================= DATA STORES =================
  users: any[] = []; // list of users
  courses: any[] = []; // list of courses

  // ================= UI STATE FLAGS =================
  showForm = false; // controls modal visibility
  editMode = false; // true = edit, false = create

  // ================= SELECTED IDS =================
  selectedUserId!: number; // user for profile creation
  selectedStudentId!: number; // student for update/delete

  // ================= FORM =================
  profileForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(3)]),

    address: new FormControl('', [Validators.required, Validators.minLength(3)]),

    attendance: new FormControl('', [Validators.required, Validators.min(0), Validators.max(100)]),

    course: new FormControl('', Validators.required),

    feeStatus: new FormControl('', Validators.required),
  });

  // ================= INITIAL LOAD =================
  constructor() {
    this.loadUsers(); // fetch users on load
    this.loadCourses(); // fetch courses on load
  }

  // ================= LOAD USERS =================
  loadUsers() {
    this.adminService.getUsers().subscribe({
      next: (res) => {
        // filter out admin user
        this.users = (res || []).filter((u: any) => u.username !== 'admin');
      },
      error: (err) => console.log(err),
    });
  }

  // ================= LOAD COURSES =================
  loadCourses() {
    this.adminService.getCourses().subscribe({
      next: (res) => {
        this.courses = res;
        console.log('COURSES:', this.courses);
      },
      error: (err) => console.log(err),
    });
  }

  // ================= OPEN CREATE FORM =================
  openForm(userId: number) {
    this.showForm = true;
    this.editMode = false;

    this.selectedUserId = userId;

    // reset form for new entry
    this.profileForm.reset();
  }

  // ================= OPEN EDIT FORM =================
  editProfile(user: any) {
    if (!user.student) return;

    this.showForm = true;
    this.editMode = true;

    this.selectedStudentId = user.student.id;

    // populate form with existing data
    this.profileForm.patchValue({
      name: user.student.name,
      address: user.student.address,
      attendance: user.student.attendance,
      course: user.student.course?.id,
      feeStatus: user.student.feeStatus,
    });
  }

  // ================= SUBMIT (CREATE / UPDATE) =================
  submit() {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    }

    const form = this.profileForm.value;

    // ================= CREATE PROFILE =================
    if (!this.editMode) {
      this.adminService.createProfile(this.selectedUserId, form).subscribe({
        next: () => {
          alert('Profile Created');
          this.closeModal();
          this.loadUsers();
        },
        error: (err) => console.log(err),
      });
    }

    // ================= UPDATE PROFILE =================
    else {
      this.adminService.updateProfile(this.selectedStudentId, form).subscribe({
        next: () => {
          alert('Profile Updated');
          this.closeModal();
          this.loadUsers();
        },
        error: (err) => console.log(err),
      });
    }
  }

  // ================= DELETE PROFILE =================
  deleteProfile(studentId: number) {
    if (!studentId) return;

    const confirmDelete = confirm('Are you sure you want to delete profile?');

    if (!confirmDelete) return;

    this.adminService.deleteProfile(studentId).subscribe({
      next: () => {
        alert('Profile Deleted');
        this.loadUsers();
      },
      error: (err) => console.log(err),
    });
  }

  // ================= VIEW PROFILE =================
  viewProfile(user: any) {
    alert(JSON.stringify(user.student, null, 2));
  }

  // ================= CLOSE MODAL =================
  closeModal() {
    this.showForm = false;
    this.editMode = false;
    this.profileForm.reset();
  }

  // ================= LOGOUT =================
  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}
