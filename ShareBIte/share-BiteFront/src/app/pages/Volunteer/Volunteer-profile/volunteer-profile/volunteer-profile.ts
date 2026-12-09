
import { HttpClient } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { environment } from '../../../../../environments/environment.development';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-volunteer-profile',
  styleUrl: './volunteer-profile.css',
  templateUrl: './volunteer-profile.html',
})
export class VolunteerProfile {
  http = inject(HttpClient);
  apiurl = environment.API_URL;
  router=inject(Router)

  fulldata = JSON.parse(localStorage.getItem('userData') || '{}');
  token = this.fulldata.token;

  pendingFoods = signal<any[]>([]);
  collectionFoods = signal<any[]>([]);
  deliveryFoods = signal<any[]>([]);

  initial = computed(() => this.fulldata.userName?.charAt(0).toUpperCase() || 'V');

  pending = computed(() => this.pendingFoods().length);
  collection = computed(() => this.collectionFoods().length);
  delivery = computed(() => this.deliveryFoods().length);

  total = computed(() => this.pending() + this.collection() + this.delivery());

  constructor() {
    this.getMyActivity();
  }
  logout(){
    this.router.navigateByUrl("/home")
  }
  getMyActivity() {
    const headers = { Authorization: `Bearer ${this.token}` };

    this.http.get<any[]>(this.apiurl + 'Volunteer/allpendingFoods', { headers }).subscribe({
      next: res => this.pendingFoods.set(res),
      error: err => console.log('Pending:', err)
    });

    this.http.get<any[]>(this.apiurl + 'Volunteer/allcollectFoods', { headers }).subscribe({
      next: res => this.collectionFoods.set(res),
      error: err => console.log('Collection:', err)
    });

    this.http.get<any[]>(this.apiurl + 'Volunteer/allapprovedFoods', { headers }).subscribe({
      next: res => this.deliveryFoods.set(res),
      error: err => console.log('Delivery:', err)
    });
  }
}
