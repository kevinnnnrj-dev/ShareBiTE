import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { environment } from '../../../../environments/environment.development';
import { FormsModule, ɵInternalFormsSharedModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  imports: [ɵInternalFormsSharedModule,FormsModule],
  selector: 'app-donor-profile',
  styleUrl: './donor-profile.css',
  templateUrl: './donor-profile.html',
})
export class DonorProfile {
  http=inject(HttpClient)
  apiUrl=environment.API_URL;
  userData = JSON.parse(localStorage.getItem('userData') || '{}');
  currentPassword="";
  newPassword="";
  router=inject(Router);
  constructor(){
    this.allStatus();
  }
  allStatus(){

  }
  LogOut(){
    this.router.navigateByUrl("/home");
  }
  changePassword() {
  this.http.post(`${this.apiUrl}Donor/donorPasswordChange`, {userEmail: this.userData.userEmail,currentPassword: this.currentPassword,newPassword: this.newPassword}).subscribe({
    next:(res:any)=>{
      alert(res.message);      
    },
    error:(err:any)=>{  
      alert(err.message);      
    }
  });
} 
}
