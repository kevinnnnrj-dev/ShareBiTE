import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet,RouterLink],
  selector: 'app-volunteer-navbar',
  styleUrl: './volunteer-navbar.css',
  templateUrl: './volunteer-navbar.html',
})
export class VolunteerNavbar {}
