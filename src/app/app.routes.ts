import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/pages/login/login.component';
import { RegisterComponent } from './features/auth/pages/register/register.component';
import { DashboardComponent } from './features/trips/pages/dashboard/dashboard.component';
import { TripOptionsComponent } from './features/trips/pages/trip-options/trip-options.component';
import { CountryComponent } from './features/destinations/pages/country/country.component';
import { MyTripsComponent } from './features/trips/pages/my-trips/my-trips.component';
import { ProfileComponent } from './features/profile/pages/profile/profile.component';

export const routes: Routes = [
  {
    path: 'auth',
    children: [
      { path: 'login', component: LoginComponent },
      { path: 'register', component: RegisterComponent },
      { path: '', redirectTo: 'register', pathMatch: 'full' }
    ]
  },

  // Dashboard (hero + explore destinations)
  { path: 'trips', component: DashboardComponent },

  // My Trips full page
  { path: 'my-trips', component: MyTripsComponent },

  // Trip creation page
  { path: 'trip-options', component: TripOptionsComponent },

  // Country details
  { path: 'country/:name', component: CountryComponent },

  // Profile page
  { path: 'profile', component: ProfileComponent },

  // Default route
  { path: '', redirectTo: 'auth/register', pathMatch: 'full' },

  // Wildcard
  { path: '**', redirectTo: 'auth/register' },
];
