import { Component, inject, signal } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment.development';
import { CommonModule } from '@angular/common';

interface Donation {
  donationId: number;
  foodName: string;
  foodType: string;
  foodQuantity: number;
  foodPerishable: boolean;
  foodExpiryDate: Date | null;
  foodDes: string;
  donorArea: string;
  donorDistrict: string;
  donorPincode: number;
  foodImage: string | null;
  foodImg: string | null;
  foodStatus: string | null;
}

@Component({
  imports: [RouterLink,CommonModule],
  selector: 'app-donor-viewdonations',
  templateUrl: './donor-viewdonations.html',
  styleUrl: './donor-viewdonations.css'
})
export class DonorViewdonations {
  routes = inject(ActivatedRoute);
  http = inject(HttpClient);

  id = this.routes.snapshot.paramMap.get('id');
  apiUrl = environment.API_URL;

  data = signal<Donation[]>([]);

  imageUrl = 'https://localhost:7192';

  constructor() {
    this.ongetId();
  }

  ongetId() {
    this.http.post<Donation[]>(
      `${this.apiUrl}Donor/GetAllDonationById`,{ donationId: Number(this.id) }
    ).subscribe({
      next: res => {
        console.log('DONATION:', res);
        this.data.set(res);
      },
      error: err => {
        console.log('ERROR:', err);
      }
    });
  }
}