import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { RouterLink } from '@angular/router';

interface Donation {
  donationId: number;
  foodName: string;
  foodType: string;
  foodQuantity: number;
  foodPerishable: boolean;
  foodExpiryDate: string | null;
  foodDes: string;
  donorArea: string;
  donorDistrict: string;
  donorPincode: number;
  foodImage: string | null;
  foodImg: string | null;
  foodStatus: String | null;
  otp:number
}

@Component({
  selector: 'app-donor-dontaions',
  imports: [CommonModule, RouterLink],
  templateUrl: './donor-dontaions.html',
  styleUrl: './donor-dontaions.css'
})
export class DonorDontaions {
  http = inject(HttpClient);
  apiurl = environment.API_URL;
  data = signal<Donation[]>([]);
  imageUrl = 'https://localhost:7192';
  userData = JSON.parse(localStorage.getItem('userData') || '{}');
  userName = this.userData.userName;
  constructor() {
    this.getDonations();
  }
  getDonations(): void {
    this.http.post<Donation[]>(`${this.apiurl}Donor/GetAllDonations`, { DonorName: this.userName }).subscribe({
      next: (res) => {
        this.data.set(res);
        console.log(this.data());
      },
      error: (err) => {
        console.error('API ERROR:', err);
      }
    });
  }
}