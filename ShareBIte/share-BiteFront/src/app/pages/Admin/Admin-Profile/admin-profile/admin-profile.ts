
import {HttpClient} from '@angular/common/http';
import {Component,computed,inject,signal} from '@angular/core';
import {environment} from '../../../../../environments/environment.development';
import {Router} from '@angular/router';

@Component({selector:'app-admin-profile',standalone:true,imports:[],templateUrl:'./admin-profile.html',styleUrl:'./admin-profile.css'})
export class AdminProfile {
  http=inject(HttpClient);
  router=inject(Router);
  apiurl=environment.API_URL;

  fulldata=JSON.parse(localStorage.getItem('userData')||'{}');
  token=this.fulldata.token;

  users=signal<any[]>([]);
  donations=signal<any[]>([]);
  requests=signal<any[]>([]);
  volunteers=signal<any[]>([]);

  initial=computed(()=>this.fulldata.userName?.charAt(0).toUpperCase()||'A');
  totalUsers=computed(()=>this.users().length);
  totalDonations=computed(()=>this.donations().length);
  pendingRequests=computed(()=>this.requests().length);
  totalVolunteers=computed(()=>this.volunteers().length);

  constructor(){this.getAdminActivity();}

  logout(){
    localStorage.removeItem('userData');
    this.router.navigateByUrl('/home');
  }

  getAdminActivity(){
    const headers={Authorization:`Bearer ${this.token}`};

    this.http.get<any[]>(this.apiurl+'Admin/allUsers',{headers}).subscribe({
      next:res=>this.users.set(res),
      error:err=>console.log('Users:',err)
    });

    this.http.get<any[]>(this.apiurl+'Admin/allDonations',{headers}).subscribe({
      next:res=>this.donations.set(res),
      error:err=>console.log('Donations:',err)
    });

    this.http.get<any[]>(this.apiurl+'Admin/allPendingRequests',{headers}).subscribe({
      next:res=>this.requests.set(res),
      error:err=>console.log('Requests:',err)
    });

    this.http.get<any[]>(this.apiurl+'Admin/allVolunteers',{headers}).subscribe({
      next:res=>this.volunteers.set(res),
      error:err=>console.log('Volunteers:',err)
    });
  }
}
