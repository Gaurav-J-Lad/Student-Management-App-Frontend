import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AdminService {
  // ================= BASE API URL =================
  private baseUrl = 'https://gaurav-lad-student-management-app-backend.onrender.com/api/admin';

  // ================= HTTP CLIENT =================
  private http = inject(HttpClient);

  // ================= USERS API =================
  // Fetch all users from backend
  getUsers() {
    return this.http.get<any[]>(`${this.baseUrl}/users`);
  }

  // ================= COURSES API =================
  // Fetch all available courses
  getCourses() {
    return this.http.get<any[]>(`${this.baseUrl}/courses`);
  }

  // ================= CREATE STUDENT PROFILE =================
  createProfile(userId: number, form: any) {
    // Transform form data into backend expected structure
    const student = {
      name: form.name,
      address: form.address,
      attendance: Number(form.attendance),
      feeStatus: form.feeStatus,

      // Must match backend entity mapping
      course: {
        id: Number(form.course),
      },
    };

    return this.http.post(`${this.baseUrl}/create-profile/${userId}`, student);
  }

  // ================= UPDATE STUDENT PROFILE =================
  updateProfile(id: number, form: any) {
    // Transform form data before sending to backend
    const student = {
      name: form.name,
      address: form.address,
      attendance: Number(form.attendance),
      feeStatus: form.feeStatus,
      course: {
        id: Number(form.course),
      },
    };

    return this.http.put(
      `${this.baseUrl}/student/${id}`,
      student,
      { responseType: 'text' }, // backend returns plain text
    );
  }

  // ================= DELETE STUDENT PROFILE =================
  deleteProfile(id: number) {
    return this.http.delete(
      `${this.baseUrl}/student/${id}`,
      { responseType: 'text' }, // backend returns plain text
    );
  }
}
