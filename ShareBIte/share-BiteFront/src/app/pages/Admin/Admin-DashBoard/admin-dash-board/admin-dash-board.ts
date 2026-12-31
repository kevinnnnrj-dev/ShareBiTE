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
  constructor() {
    this.allpendingFoods();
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
