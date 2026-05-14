import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  // ================= HTTP CLIENT =================
  private http = inject(HttpClient);

  // ================= BASE API URL =================
  private baseUrl = 'https://gaurav-lad-student-management-app-backend.onrender.com/student';

  // ================= GET STUDENT BY ID =================
  getStudent(id: number) {
    return this.http.get(`${this.baseUrl}/${id}`);
  }

  // ================= UPDATE STUDENT =================
  updateStudent(id: number, data: any) {
    // Convert/normalize data before sending to backend
    const payload = {
      ...data,
      age: Number(data.age), // ensure age is number type
    };

    return this.http.put(`${this.baseUrl}/${id}`, payload);
  }
}
