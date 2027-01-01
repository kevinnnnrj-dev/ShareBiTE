import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet,RouterLink,RouterLinkActive],
  selector: 'app-navbar-admin',
  styleUrl: './navbar-admin.css',
  templateUrl: './navbar-admin.html',
})
export class NavbarAdmin {}
