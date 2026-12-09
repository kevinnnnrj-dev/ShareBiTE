
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { environment } from '../../../../../environments/environment.development';

@Component({
  imports: [DatePipe],
  selector: 'app-volunteer-allfoods',
  styleUrl: './volunteer-allfoods.css',
  templateUrl: './volunteer-allfoods.html',
})
export class VolunteerAllfoods {
  http = inject(HttpClient);
  data = signal<any[]>([]);
  imageUrl = 'https://localhost:7192';
  api = environment.API_URL;
  resultdata = signal<boolean>(false);
  constructor() {
    this.allpendingFoods();
  }

  allpendingFoods() {
    this.http.get<any[]>(this.api + "Volunteer/allpendingFoods").subscribe({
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
  approveRequest(requestId: number) {
    alert("Are you Sure?")
    this.http.put<boolean>(this.api+'Volunteer/PendingToApprove',requestId).subscribe({
      next:res=>{
        this.resultdata.set(res)
        if(res){
          this.data.update(items=>items.filter(x=>x.requestId!==requestId));
        }
      },
      error:err=>{
        console.log(err);
      }
    })
  }
  rejectRequest(requestId: number) {
    alert("Are you Sure?")
    this.http.delete<boolean>(this.api+'Volunteer/RejectRequest/'+requestId).subscribe({
      next:res=>{
        this.resultdata.set(res)
        if(res){
          this.data.update(items=>items.filter(x=>x.requestId!==requestId));
        }
      },
      error:err=>{
        console.log(err);
      }
    })
  }

}
