import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet,RouterLink],
  selector: 'app-navbar-admin',
  styleUrl: './navbar-admin.css',
  templateUrl: './navbar-admin.html',
})
export class NavbarAdmin {}
