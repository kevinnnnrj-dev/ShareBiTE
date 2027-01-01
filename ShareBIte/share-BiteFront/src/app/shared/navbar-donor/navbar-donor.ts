import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet,RouterLink,RouterLinkActive],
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
