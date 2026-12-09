import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { environment } from '../../../../../environments/environment.development';
import { DatePipe } from '@angular/common';
import { single } from 'rxjs';

@Component({
  imports: [DatePipe],
  selector: 'app-volunteer-approved',
  styleUrl: './volunteer-approved.css',
  templateUrl: './volunteer-approved.html',
})
export class VolunteerApproved {
  http = inject(HttpClient);
  data = signal<any[]>([]);
  imageUrl = 'https://localhost:7192';
  api = environment.API_URL;
  verify = signal<boolean>(false);
  otp = signal('');
  constructor() {
    this.allcollectFoods();
  }

  allcollectFoods() {
    this.http.get<any[]>(this.api + "Volunteer/allcollectFoods").subscribe({
      next: res => {
        this.data.set(res);
        console.log(this.data());
      },
      error: err => {
        console.log(err.status);
        console.log(err.url);
        console.log(err.error);
      }
    });
  }
  otpverify(item: any) {
    const body = {
      id: item.donationId,
      requestId: item.requestId,
      otp: Number(this.otp())
    };
    this.http.post<boolean>(this.api + "Volunteer/VerifyDonorOtp", body).subscribe({
      next: res => {
        if (res) {
          alert("OTP verification is Success")
          this.data.update(items=>items.filter(x=>x.requestId!==item.requestId));
        }
        else {
          console.log("Entered OTP is Incorrect");
        }
      },
      error: err => {
        console.log("Validation errors:", err.error.errors);
        console.log("Full error:", err.error);
      }
    })
  }
}
