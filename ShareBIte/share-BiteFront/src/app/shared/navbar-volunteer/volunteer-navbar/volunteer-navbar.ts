import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet,RouterLink,RouterLinkActive],
  selector: 'app-volunteer-navbar',
  styleUrl: './volunteer-navbar.css',
  templateUrl: './volunteer-navbar.html',
})
export class VolunteerNavbar {}
