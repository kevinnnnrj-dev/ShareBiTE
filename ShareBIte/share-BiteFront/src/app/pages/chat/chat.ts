import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { timeout } from 'rxjs';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';
import { environment } from '../../../environments/environment';
@Component({selector:'app-chat',standalone:true,imports:[CommonModule,FormsModule],templateUrl:'./chat.html',styleUrl:'./chat.css'})
export class ChatPage implements OnInit,OnDestroy {
  private http=inject(HttpClient); private token=JSON.parse(localStorage.getItem('userData')||'{}').token||''; private api=environment.API_URL; private hub?:HubConnection; private headers=new HttpHeaders({Authorization:`Bearer ${this.token}`}); private searchTimer:any; private requestId=0; private messageCache=new Map<number,any[]>();
  me=JSON.parse(localStorage.getItem('userData')||'{}'); users:any[]=[]; filtered:any[]=[]; messages:any[]=[]; selected:any=null; onlineIds=new Set<string>(); draft=''; search=''; connected=false; loading=false; loadError='';
  ngOnInit(){this.loadUsers();this.connect();}
  ngOnDestroy(){clearTimeout(this.searchTimer);this.hub?.stop();}
  loadUsers(search=''){const params=search?new HttpParams().set('search',search):new HttpParams();this.http.get<any[]>(this.api+'Chat/users',{headers:this.headers,params}).subscribe({next:r=>{this.loadError='';this.users=r;this.filtered=r;},error:()=>{this.users=[];this.filtered=[];this.loadError='Unable to load members. Check that the backend is running and you are signed in.';}});}
  filterUsers(){clearTimeout(this.searchTimer);this.searchTimer=setTimeout(()=>this.loadUsers(this.search.trim()),250);}
  connect(){
    const root=this.api.replace(/\/api\/?$/,'');
    this.hub=new HubConnectionBuilder().withUrl(root+'/chatHub',{accessTokenFactory:()=>this.token}).withAutomaticReconnect().build();
    this.hub.on('OnlineUsers',(ids:string[])=>this.onlineIds=new Set(ids.map(String)));
    this.hub.on('UserOnline',(id:string)=>{this.onlineIds.add(String(id));this.users=[...this.users];});
    this.hub.on('UserOffline',(id:string)=>{this.onlineIds.delete(String(id));this.users=[...this.users];});
    this.hub.on('ReceiveMessage',(m:any)=>{const otherId=Number(m.senderId)===Number(this.me.userId)?Number(m.receiverId):Number(m.senderId);let contact=this.users.find(u=>Number(u.userId)===otherId);if(!contact){this.loadUsers(this.search.trim());}else{contact.lastMessage=m.message;contact.lastMessageAt=m.sentAt;contact.unread=Number(m.senderId)===Number(this.me.userId)||Number(this.selected?.userId)===otherId?0:(contact.unread||0)+1;this.users=[contact,...this.users.filter(u=>u!==contact)];this.filtered=this.search?this.filtered:this.users;}if(this.selected&&Number(this.selected.userId)===otherId){this.messages=this.messages.filter(x=>x.clientMessageId!==m.clientMessageId);if(!this.messages.some(x=>x.messageId===m.messageId))this.messages=[...this.messages,m];this.messageCache.set(otherId,this.messages);}});
    this.hub.onreconnected(()=>this.connected=true);this.hub.onclose(()=>this.connected=false);this.hub.start().then(()=>this.connected=true).catch(()=>this.connected=false);
  }
  openChat(user:any){this.selected=user;user.unread=0;const id=Number(user.userId);const cached=this.messageCache.get(id);this.messages=cached||[];this.loadError='';this.loading=!cached;const request=++this.requestId;this.http.get<any[]>(this.api+'Chat/messages/'+id,{headers:this.headers}).pipe(timeout({first:12000})).subscribe({next:r=>{if(request===this.requestId){this.messages=r;this.messageCache.set(id,r);this.loading=false;}},error:()=>{if(request===this.requestId){this.loading=false;if(!cached)this.loadError='Messages could not be loaded. Check that the backend is running and the ChatMessages table exists.';}}});}
  send(){const text=this.draft.trim();if(!text||!this.selected||!this.hub||!this.connected)return;const id=crypto.randomUUID();this.draft='';this.messages=[...this.messages,{messageId:'temp-'+id,clientMessageId:id,senderId:this.me.userId,receiverId:this.selected.userId,message:text,sentAt:new Date(),pending:true}];this.messageCache.set(Number(this.selected.userId),this.messages);this.hub.invoke('SendMessage',this.selected.userId,text,id).catch(()=>{this.messages=this.messages.filter(m=>m.clientMessageId!==id);this.messageCache.set(Number(this.selected.userId),this.messages);this.draft=text;});}
  isMine(senderId:any){return Number(senderId)===Number(this.me.userId);}
  trackMessage(_:number,m:any){return m.messageId;}
}