import { RescuePanel } from './rescue/rescue-panel';
import { Routes } from '@angular/router';

import { HomePage } from './pages/home-page/home-page';
import { LoginPage } from './pages/login-page/login-page';
import { RegistrationPage } from './pages/registration-page/registration-page';
import { DonorDonate } from './pages/Donor/donor-donate/donor-donate';
import { NavbarAuth } from './shared/navbar-auth/navbar-auth';
import { NavbarDonor } from './shared/navbar-donor/navbar-donor';
import { DonorDontaions } from './pages/Donor/donor-dontaions/donor-dontaions';
import { DonorViewdonations } from './pages/Donor/donor-viewdonations/donor-viewdonations';
import { DonorProfile } from './pages/Donor/donor-profile/donor-profile';
import { NavbarFoodseeker } from './shared/navbar-foodseeker/navbar-foodseeker';
import { FoodseekerFindfood } from './pages/food-seeker/foodseeker-findFood/foodseeker-findfood/foodseeker-findfood';
import { FoodseekerFoodrequests } from './pages/food-seeker/foodseeker-requests/foodseeker-foodrequests/foodseeker-foodrequests';
import { FoodseekerProfile } from './pages/food-seeker/foodseeker-profile/foodseeker-profile/foodseeker-profile';
import { VolunteerNavbar } from './shared/navbar-volunteer/volunteer-navbar/volunteer-navbar';
import { VolunteerAllfoods } from './pages/Volunteer/Volunteer-Allfoods/volunteer-allfoods/volunteer-allfoods';
import { VolunteerCompleted } from './pages/Volunteer/Volunteer-Completed/volunteer-completed/volunteer-completed';
import { VolunteerApproved } from './pages/Volunteer/Volunteer-approvedfood/volunteer-approved/volunteer-approved';
import { VolunteerProfile } from './pages/Volunteer/Volunteer-profile/volunteer-profile/volunteer-profile';
import { NavbarAdmin } from './shared/navbar-admin/navbar-admin/navbar-admin';
import { AdminDashBoard } from './pages/Admin/Admin-DashBoard/admin-dash-board/admin-dash-board';
import { AdminProfile } from './pages/Admin/Admin-Profile/admin-profile/admin-profile';

export const routes: Routes = [
  {
    path:"",
    redirectTo:"home",
    pathMatch: "full"
  },
  {
    path:"",
    component: NavbarAuth,
    children: [
      {
        path: "home",
        component: HomePage
      },
      {
        path: "login-page",
        component: LoginPage
      },
      {
        path: "register-page",
        component: RegistrationPage
      }
    ]
  },
  {
    path:"Foodseeker",
    component:NavbarFoodseeker,
    children:[
      {path:'rescue',component:RescuePanel},
      {
        path:"",
        redirectTo:"Home",
        pathMatch:'full'
      },
      {
        path:"Home",
        component:HomePage
      },
      {
        path:"findFood",
        component:FoodseekerFindfood
      },
      {
        path:"myRequests",
        component:FoodseekerFoodrequests
      },
      {
        path:"foodSeekerProfile",
        component:FoodseekerProfile
      }
    ]
  },
  {
    path: "Donor",
    component: NavbarDonor,
    children: [
      {path:'rescue',component:RescuePanel},
      {
        path:"",
        redirectTo:"donorHome",
        pathMatch:'full'
      },
      {
        path: "donorDonate",
        component: DonorDonate
      },
      {
        path: "donorHome",
        component: HomePage
      },
      {
        path: "donorDonations",
        component: DonorDontaions
      },
      {
        path:"viewDonations/:id",
        component:DonorViewdonations
      },{
        path:"donorProfile",
        component:DonorProfile
      }
    ]
  },{
    path:"Volunteer",
    component:VolunteerNavbar,
    children:[
      {path:'rescue',component:RescuePanel},
      {
        path:"",
        redirectTo:"Home",
        pathMatch:'full'
      },
      {
        path:"Home",
        component:HomePage
      },
      {
        path:"allFoods",
        component:VolunteerAllfoods
      },
      {
        path:"deliverFood",
        component:VolunteerCompleted
      },
      {
        path:"collectFood",
        component:VolunteerApproved
      },
      {
        path:"volunteerProfile",
        component:VolunteerProfile
      }
    ]
  },{
    path:"Admin",
    component:NavbarAdmin,
    children:[
      {path:'rescue',component:RescuePanel},
      {
        path:"",
        component:HomePage,
        pathMatch:'full'
      },
      {
        path:"Home",
        component:HomePage
      },
      {
        path:"DashBoard",
        component:AdminDashBoard
      },
      {
        path:"Profile",
        component:AdminProfile
      }
  ]
  }

];
