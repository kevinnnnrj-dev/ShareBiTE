import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-navbar-auth',
  styleUrl: './navbar-auth.css',
  templateUrl: './navbar-auth.html',
})
export class NavbarAuth {}
