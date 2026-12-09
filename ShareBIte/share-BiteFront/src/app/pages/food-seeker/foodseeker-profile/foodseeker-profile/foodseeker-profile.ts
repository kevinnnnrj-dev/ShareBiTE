import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from '../../../../../environments/environment.development';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-foodseeker-profile',
  styleUrl: './foodseeker-profile.css',
  templateUrl: './foodseeker-profile.html',
})
export class FoodseekerProfile {
  http = inject(HttpClient)
  apiUrl = environment.API_URL;
  userData = JSON.parse(localStorage.getItem('userData') || '{}');
  currentPassword = "";
  newPassword = "";
  totalRequests = 0;
  completedRequests = 0;
  pendingRequests = 0;
  router = inject(Router);
  LogOut() {
    this.router.navigateByUrl("/home");
  }
  changePassword() {
    this.http.post(`${this.apiUrl}FoodSeeker/FoodseekerPasswordChange`, {
      userEmail: this.userData.userEmail,
      currentPassword: this.currentPassword,
      newPassword: this.newPassword
    }).subscribe({
      next: (res: any) => alert(res.message),
      error: (err: any) => alert(err.error?.message || 'Password change failed')
    });
  }
}
