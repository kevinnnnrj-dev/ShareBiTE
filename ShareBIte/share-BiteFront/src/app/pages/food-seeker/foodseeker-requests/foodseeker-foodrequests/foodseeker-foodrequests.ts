import { Component, computed, inject,signal } from '@angular/core';
import { environment } from '../../../../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { DatePipe } from '@angular/common';

@Component({
  imports: [DatePipe],
  selector: 'app-foodseeker-foodrequests',
  styleUrl: './foodseeker-foodrequests.css',
  templateUrl: './foodseeker-foodrequests.html',
})
export class FoodseekerFoodrequests {
  http=inject(HttpClient);
  apiurl=environment.API_URL;

  fulldata=JSON.parse(localStorage.getItem('userData')||'{}');
  token=this.fulldata.token;

  data=signal<any[]>([]);
  filter=signal('All');

  total=computed(()=>this.data().length);
  pending=computed(()=>this.data().filter(x=>x.status==='Pending').length);
  approved=computed(()=>this.data().filter(x=>x.status==='Approved').length);
  completed=computed(()=>this.data().filter(x=>x.status==='Completed').length);

  filteredRequests=computed(()=>this.data().filter(x=>this.filter()==='All'||x.status===this.filter()));

  constructor(){
    this.getMyRequests();
  }

  getMyRequests(){
    this.http.get<any[]>(this.apiurl+'FoodSeeker/AllRequestedFood',{
      headers:{Authorization:`Bearer ${this.token}`}
    }).subscribe({
      next:res=>{
        this.data.set(res),
        console.log(this.data());
      },
      error:err=>console.log('Error:',err)
    });
  }
}
