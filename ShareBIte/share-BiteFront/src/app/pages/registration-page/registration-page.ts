import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { NavbarAuth } from "../../shared/navbar-auth/navbar-auth";
import { FormGroup, ReactiveFormsModule,FormBuilder,Validators, AbstractControl, ValidationErrors} from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { environment } from '../../../environments/environment';

@Component({
  imports: [RouterLink,ReactiveFormsModule],
  selector: 'app-registration-page',
  styleUrl: './registration-page.css',
  templateUrl: './registration-page.html',
})
export class RegistrationPage {
  userModel!:FormGroup;
  router=inject(Router)
  constructor(private ff: FormBuilder) {
    this.userModel = this.ff.group({
      userName:['',[Validators.required]],
      userEmail:['',[Validators.email]],
      userPhone:['',[Validators.pattern(/^(?:\+91)?[6-9]\d{9}$/)]],
      userPassword:['',[Validators.required,Validators.minLength(6)]],
      userRole:['',[Validators.required]],
      userTerms:['',[Validators.requiredTrue]]
    }, { validators: (group: AbstractControl): ValidationErrors | null =>
      group.value.userEmail?.trim() || group.value.userPhone?.trim() ? null : { contactRequired: true } });
  }
  http=inject(HttpClient);
  apiUrl=environment.API_URL;
  onCreateUser(){
    this.http.post(this.apiUrl +"Auth/CreateUser",{ ...this.userModel.value, userEmail: this.userModel.value.userEmail.trim() || null,
      userPhone: this.userModel.value.userPhone.trim() || null }).subscribe({
      next:(res:any)=>{
        if (!res.success) alert(res.message);
        if(res.success){
          alert(res.message);
          this.router.navigateByUrl("/login-page");
        }
      },
      error:(err:any)=>{
        console.log(err);
        alert("Registration Failed")
      }
    })
  }
}
