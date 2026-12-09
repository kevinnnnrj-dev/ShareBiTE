import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import * as L from 'leaflet';
import { environment } from '../../../../environments/environment.development';
import { form } from '@angular/forms/signals';

@Component({
  selector: 'app-donor-donate',
  imports: [ReactiveFormsModule],
  templateUrl: './donor-donate.html',
  styleUrl: './donor-donate.css'
})
export class DonorDonate {
  @ViewChild('mapContainer') mapContainer?: ElementRef<HTMLDivElement>;

  showMap = false;
  locationSelected = false;
  locationPicked = false;
  loadingLocation = false;
  latitude = 0;
  longitude = 0;

  private map?: L.Map;
  private marker?: L.Marker;
  donationForm;
  http=inject(HttpClient)
  constructor(private fb: FormBuilder) {
    this.donationForm = this.fb.group({
      foodName: ['', Validators.required],
      foodType: ['', Validators.required],
      quantity: [null as number | null, [Validators.required, Validators.min(1)]],
      isPerishable: [null as boolean | null, Validators.required],
      expiryDate: [''],
      description: [''],
      area: ['', Validators.required],
      district: ['', Validators.required],
      pincode: ['', Validators.required],
      foodImage: [null as File | null, Validators.required],
      foodSafety: [false, Validators.requiredTrue]
    });
  }

  getToday(): string {
    return new Date().toISOString().split('T')[0];
  }

  selectImage(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('Please select an image.');
      input.value = '';
      return;
    }
    this.donationForm.patchValue({ foodImage: file });
  }

  openMap(): void {
    this.showMap = true;
    this.locationPicked = false;
    this.loadingLocation = false;
    this.donationForm.patchValue({ area: '', district: '', pincode: '' });
    setTimeout(() => this.initializeMap(), 100);
  }

  private initializeMap(): void {
    if (!this.mapContainer) return;

    this.map?.remove();

    const latitude = 10.6500;
    const longitude = 76.2700;

    this.map = L.map(this.mapContainer.nativeElement).setView([latitude, longitude], 14);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(this.map);

    this.map.on('click', (event: L.LeafletMouseEvent) => {
      this.selectLocation(event.latlng.lat, event.latlng.lng);
    });

    setTimeout(() => this.map?.invalidateSize(), 200);
  }

  private selectLocation(latitude: number, longitude: number): void {
    this.latitude = latitude;
    this.longitude = longitude;
    this.locationPicked = true;
    this.loadingLocation = true;
    this.donationForm.patchValue({ area: '', district: '', pincode: '' });

    if (this.marker) {
      this.marker.setLatLng([latitude, longitude]);
    } else {
      this.marker = L.marker([latitude, longitude]).addTo(this.map!);
    }

    this.getAddress(latitude, longitude);
  }

  private getAddress(latitude: number, longitude: number): void {
    const url = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json&addressdetails=1&zoom=18`;

    this.http.get<any>(url).subscribe({
      next: response => {
        console.log('Nominatim response:', response);

        const address = response?.address;
        if (!address) {
          this.loadingLocation = false;
          alert('Address not found.');
          return;
        }

        const area = address.suburb || address.neighbourhood || address.village || address.town || address.city || address.municipality || '';
        const district = address.state_district || address.district || address.county || '';
        const pincode = address.postcode || '';

        this.donationForm.patchValue({ area, district, pincode });

        console.log('Area:', area);
        console.log('District:', district);
        console.log('Pincode:', pincode);
        console.log('Form:', this.donationForm.value);

        this.loadingLocation = false;
      },
      error: error => {
        console.error('Reverse geocoding error:', error);
        this.loadingLocation = false;
        alert('Unable to fetch location details.');
      }
    });
  }

  confirmLocation(): void {
    if (!this.locationPicked) {
      alert('Please click on the map.');
      return;
    }

    if (this.loadingLocation) {
      alert('Please wait for the address to load.');
      return;
    }

    const { area, district, pincode } = this.donationForm.value;

    if (!area || !district || !pincode) {
      alert('Location details are incomplete.');
      return;
    }

    this.locationSelected = true;
    this.closeMap();
  }

  changeLocation(): void {
    this.locationSelected = false;
    this.openMap();
  }

  closeMap(): void {
    this.map?.remove();
    this.map = undefined;
    this.marker = undefined;
    this.showMap = false;
  }

  createDonation(): void {
    if (!this.locationSelected) {
      alert('Please select pickup location.');
      return;
    }

    if (this.donationForm.invalid) {
      this.donationForm.markAllAsTouched();
      return;
    }
    const data = this.donationForm.value;

    const formData = new FormData();
    const userName=JSON.parse(localStorage.getItem('userData') ?? '{}')?.userName ?? '';

    formData.append('userName',userName ?? '');
    formData.append('foodName', data.foodName ?? '');
    formData.append('foodType', data.foodType ?? '');
    formData.append('foodQuantity', String(data.quantity ?? ''));
    formData.append('foodPerishable', String(data.isPerishable ?? false));
    formData.append('foodExpiryDate', data.expiryDate ?? '');
    formData.append('foodDes', data.description ?? '');
    formData.append('donorArea', data.area ?? '');
    formData.append('donorDistrict', data.district ?? '');
    formData.append('donorPincode', data.pincode ?? '');

    if (data.foodImage) {
      formData.append('FoodImage', data.foodImage);
    }
    const apiurl=environment.API_URL;
    this.http.post(`${apiurl}donor/CreateDonorDonation`,formData).subscribe({
      next:(res:any)=>{
        alert(res.message)
        this.donationForm.reset();
      },
      error:(err:any)=>{
        console.log(err.message)
      }
    })
  }
}