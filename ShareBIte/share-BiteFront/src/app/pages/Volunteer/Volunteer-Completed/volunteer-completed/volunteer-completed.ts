
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { environment } from '../../../../../environments/environment.development';

@Component({
  imports: [DatePipe],
  selector: 'app-volunteer-completed',
  styleUrl: './volunteer-completed.css',
  templateUrl: './volunteer-completed.html',
})
export class VolunteerCompleted {
  http = inject(HttpClient);
  data = signal<any[]>([]);
  imageUrl = 'https://localhost:7192';
  api = environment.API_URL;

  constructor() {
    this.allapprovedfoods();
  }

  allapprovedfoods() {
    this.http.get<any[]>(this.api + 'Volunteer/allapprovedFoods').subscribe({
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

  verifyDeliveryOtp(item: any, otp: string) {
    if (!/^\d{4}$/.test(otp)) {
      alert('Enter a valid 4-digit OTP');
      return;
    }

    const body = {
      requestId: item.requestId,
      otp: Number(otp)
    };

    this.http.post<boolean>(this.api+'Volunteer/VerifyfoodseekerOtp',body).subscribe({
      next: res => {
        console.log(otp);
        if (res) {
          alert('OTP verification is successful');
        } else {
          console.log(res);
          alert('Entered OTP is incorrect');
        }
      },
      error: err => {
        console.log('Validation errors:', err.error?.errors);
        console.log('Full error:', err.error);
      }
    });
  }
}
