import {Component} from '@angular/core';
import {RouterLink,RouterLinkActive, RouterOutlet} from '@angular/router';

@Component({selector:'app-navbar-foodseeker',
  standalone:true,
  imports:[RouterLink,RouterLinkActive,RouterOutlet],
  templateUrl:'./navbar-foodseeker.html',
  styleUrl:'./navbar-foodseeker.css'})

export class NavbarFoodseeker{}