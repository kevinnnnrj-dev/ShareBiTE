import { Component, inject, signal } from '@angular/core';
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
export class FoodseekerFindfood {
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
        console.log("Req sent",res);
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
