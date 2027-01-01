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
      userEmail: ['', [Validators.required, Validators.email]],
      userPassword: ['', [Validators.required, Validators.minLength(6)]]
    });
  }
  apiUrl = environment.API_URL;
  http = inject(HttpClient);
  router = inject(Router);
  loginUser() {
    this.http.post(this.apiUrl + "Auth/LoginUser", this.userModel.value).subscribe({
      next: (res: any) => {
        console.log(res);
        if (res.success) {
          alert(res.message);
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
        alert(err.error.message);
      }
    })
  }
}
