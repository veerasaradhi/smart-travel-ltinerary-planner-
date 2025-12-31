import { Routes } from '@angular/router';
import { ItineraryListComponent } from './components/itinerary-list/itinerary-list.component';
import { ItineraryDetailsComponent } from './components/itinerary-details/itinerary-details.component';
import { ItineraryCreationComponent } from './components/itinerary-creation/itinerary-creation.component';
import { ItineraryEditComponent } from './components/itinerary-edit/itinerary-edit.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { LoginComponent } from './components/login/login.component';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/itineraries', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'itineraries', component: ItineraryListComponent, canActivate: [AuthGuard] },
  { path: 'itineraries/new', component: ItineraryCreationComponent, canActivate: [AuthGuard] },
  { path: 'itineraries/:id', component: ItineraryDetailsComponent, canActivate: [AuthGuard] },
  { path: 'itineraries/:id/edit', component: ItineraryEditComponent, canActivate: [AuthGuard] },
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: '**', redirectTo: '/itineraries' }
];

