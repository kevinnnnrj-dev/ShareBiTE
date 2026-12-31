import { Component, inject, signal, OnDestroy } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment.development';
@Component({
  selector:'app-rescue-panel', standalone:true,
  template:`<section class="mx-auto max-w-5xl p-6 space-y-4">
    <h1 class="text-2xl font-bold">Rescue activity</h1>
    <p>Request status updates refresh every 30 seconds.</p>
    @if(error()){<p>Unable to load activity. Please sign in again.</p>}
    @for(item of updates(); track item.requestId){
      <div class="rounded border p-3">#{{item.requestId}} · {{item.foodName}} · {{item.status}}</div>
    }
    @if(history().length){
      <h2 class="text-xl font-semibold">Completed rescue history</h2>
      @for(item of history(); track item.requestId){
        <div class="rounded border p-3">{{item.foodName}} · {{item.requestedQuantity}} units</div>
      }
    }
    @if(impact(); as i){
      <h2 class="text-xl font-semibold">Impact</h2>
      <p>{{i.completedDeliveries}} completed deliveries · {{i.foodUnitsRescued}} food units rescued</p>
    }
    @if(board().length){
      <h2 class="text-xl font-semibold">Top donors</h2>
      @for(item of board(); track $index){<p>{{item.donor}} · {{item.units}} units</p>}
    }
    @if(recommendations().length){
      <h2 class="text-xl font-semibold">Food suggestions</h2>
      @for(item of recommendations(); track item.donationId){<p>{{item.foodName}} · {{item.donorDistrict}} · {{item.foodQuantity}} units</p>}
    }
  </section>`
})
export class RescuePanel implements OnDestroy {
  private http=inject(HttpClient);
  private user=JSON.parse(localStorage.getItem('userData')||'{}');
  private options={headers:{Authorization:'Bearer '+(this.user.token||'')}};
  private api=environment.API_URL+'rescue/';
  updates=signal<any[]>([]); history=signal<any[]>([]); impact=signal<any>(null);
  board=signal<any[]>([]); recommendations=signal<any[]>([]); error=signal(false);
  private timer:ReturnType<typeof setInterval>;
  constructor(){
    this.refresh();
    this.http.get<any[]>(this.api+'history',this.options).subscribe({next:x=>this.history.set(x),error:()=>{}});
    this.http.get<any>(this.api+'impact',this.options).subscribe({next:x=>this.impact.set(x),error:()=>{}});
    this.http.get<any[]>(this.api+'leaderboard',this.options).subscribe({next:x=>this.board.set(x),error:()=>{}});
    this.http.get<any[]>(this.api+'recommendations',this.options).subscribe({next:x=>this.recommendations.set(x),error:()=>{}});
    this.timer=setInterval(()=>this.refresh(),30000);
  }
  refresh(){this.http.get<any[]>(this.api+'updates',this.options).subscribe({next:x=>{this.updates.set(x);this.error.set(false)},error:()=>this.error.set(true)});}
  ngOnDestroy(){clearInterval(this.timer);}
}
