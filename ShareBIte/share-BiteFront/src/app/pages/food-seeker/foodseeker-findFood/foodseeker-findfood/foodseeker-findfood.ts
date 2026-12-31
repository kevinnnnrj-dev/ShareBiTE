import { Component, inject, signal, OnDestroy } from '@angular/core';
import { environment } from '../../../../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [DatePipe,FormsModule],
  selector: 'app-foodseeker-findfood',
  styleUrl: './foodseeker-findfood.css',
  templateUrl: './foodseeker-findfood.html',
})
export class FoodseekerFindfood implements OnDestroy {
  now = signal(Date.now());
  private timer = setInterval(() => this.now.set(Date.now()), 1000);
  ngOnDestroy() { clearInterval(this.timer); }
  expiryLabel(value: string | null): string {
    if (!value) return 'No expiry specified';
    const ms = new Date(value).getTime() - this.now();
    if (!Number.isFinite(ms)) return 'Expiry unavailable';
    if (ms <= 0) return 'Expired';
    const seconds = Math.ceil(ms / 1000);
    return Math.floor(seconds / 3600) + 'h ' + Math.floor(seconds % 3600 / 60) + 'm ' + seconds % 60 + 's left';
  }
  apiurl=environment.API_URL;
  http=inject(HttpClient)
  data = signal<any[]>([]);
  foodCount:{[key:number]:number}={};
  constructor(){
    this.getallfoods();
  }
  fulldata=JSON.parse(localStorage.getItem('userData') || '{}');
  token=this.fulldata.token;
  showwww(id:number){
    const quantity=this.foodCount[id];
    const food=this.data().find(x=>x.donationId==id);
    if(!quantity||quantity<1||quantity>food.foodQuantity){
      alert('Enter a valid quantity');
      return;
    }
    console.log('Login data:',this.fulldata);
console.log('JWT token:',this.token);
    const body={donationId:id,requestedQuantity:this.foodCount[id]};
    this.http.post(this.apiurl+'FoodSeeker/requestfood',body,{headers:{Authorization:`Bearer ${this.token}`}}).subscribe({
      next:res=>{
        if (!res) { alert('Food request unavailable or expired'); return; }
        alert("The requested is Success")
      },
      error:err=>{
        console.log("Req failed",err);
      }
    })

  }

  getallfoods(){
    this.http.get<any[]>(this.apiurl+'FoodSeeker/getallfoods').subscribe({
      next:res=>{
        console.log(res);
        this.data.set(res);
      },
      error:err=>{
        console.log('ERROR:', err);
      }
    })
  }
}
