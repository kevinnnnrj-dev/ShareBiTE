import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { NavbarAuth } from "../../shared/navbar-auth/navbar-auth";
import { FormGroup, ReactiveFormsModule,FormBuilder,Validators} from '@angular/forms';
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
      userEmail:['',[Validators.required,Validators.email]],
      userPassword:['',[Validators.required,Validators.minLength(6)]],
      userRole:['',[Validators.required]],
      userTerms:['',[Validators.requiredTrue]]
    });
  }
  http=inject(HttpClient);
  apiUrl=environment.API_URL;
  onCreateUser(){
    this.http.post(this.apiUrl +"Auth/CreateUser",this.userModel.value).subscribe({
      next:(res:any)=>{
        console.log(res);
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
