import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment.development';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-login-page',
  styleUrl: './login-page.css',
  templateUrl: './login-page.html',
})
export class LoginPage {

  userModel!: FormGroup;
  constructor(private fb: FormBuilder) {
    this.userModel = this.fb.group({
      identifier: ['', [Validators.required, Validators.pattern(/^(?:[^\s@]+@[^\s@]+\.[^\s@]+|(?:\+91)?[6-9]\d{9})$/)]],
      userPassword: ['', [Validators.required, Validators.minLength(6)]]
    });
  }
  apiUrl = environment.API_URL;
  http = inject(HttpClient);
  router = inject(Router);
  loading=false;
  loginUser() {
    if(this.userModel.invalid||this.loading)return;
    this.loading=true;
    this.http.post(this.apiUrl + "Auth/LoginUser", { userEmail: this.userModel.value.identifier.includes('@') ? this.userModel.value.identifier.trim() : null,
      userPhone: this.userModel.value.identifier.includes('@') ? null : this.userModel.value.identifier.trim(),
      userPassword: this.userModel.value.userPassword }).subscribe({
      next: (res: any) => {
        if (!res.success) alert(res.message);
        if (res.success) {
          localStorage.setItem('userData', JSON.stringify(res.data));
          if (res.data.userRole === 'Food Seeker')
            this.router.navigate(['/Foodseeker']);
          else if (res.data.userRole === 'Donor')
            this.router.navigate(['/Donor']);
          else if (res.data.userRole === 'Volunteer')
            this.router.navigate(['/Volunteer']);
          else if (res.data.userRole === 'Admin')
            this.router.navigate(['/Admin']);
        }
      },
      error: (err: any) => {
        this.loading=false;
        alert(err.error?.message||'Login failed. Please try again.');
      }
    })
  }
}
