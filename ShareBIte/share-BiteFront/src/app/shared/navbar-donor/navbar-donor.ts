import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet,RouterLink],
  selector: 'app-navbar-donor',
  styleUrl: './navbar-donor.css',
  templateUrl: './navbar-donor.html',
})
export class NavbarDonor {
  router=inject(Router);
  logout(){
    alert("Are you Sure")
    this.router.navigateByUrl("/home")
  }
}
