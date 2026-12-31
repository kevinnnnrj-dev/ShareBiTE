import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { environment } from '../../../../../environments/environment.development';

@Component({
  imports: [DatePipe],
  selector: 'app-admin-dash-board',
  styleUrl: './admin-dash-board.css',
  templateUrl: './admin-dash-board.html',
})
export class AdminDashBoard {
  http = inject(HttpClient);
  data = signal<any[]>([]);
  imageUrl = 'https://localhost:7192';
  api = environment.API_URL;
  resultdata = signal<boolean>(false);
  stats = signal<any>(null);
  analyticsError = false;
  constructor() {
    this.loadAnalytics();
    this.allpendingFoods();
  }

  loadAnalytics() {
    let token = '';
    try { token = JSON.parse(localStorage.getItem('userData') || '{}').token || ''; } catch {}
    this.http.get<any>(this.api + 'analytics', { headers: { Authorization: 'Bearer ' + token } }).subscribe({
      next: res => this.stats.set(res),
      error: () => this.analyticsError = true
    });
  }

  allpendingFoods() {
    this.http.get<any[]>(this.api + "Volunteer/allTypeFoods").subscribe({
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

}
