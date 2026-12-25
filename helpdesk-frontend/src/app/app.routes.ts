import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { TicketsComponent } from './pages/tickets/tickets.component';

export const routes: Routes = [
  { path: '', redirectTo: 'tickets', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'tickets', component: TicketsComponent },
  { path: '**', redirectTo: 'tickets' }
];
