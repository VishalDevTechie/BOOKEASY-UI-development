import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login.component';
import { RegisterComponent } from './auth/register.component';
import { authGuard } from './core/auth.guard';
import { roleGuard } from './core/role.guard';

// Placeholder components (create these later)
import { AdminDashboardComponent } from './dashboard/admin-dashboard.component';
import { UserDashboardComponent } from './dashboard/user-dashboard.component';
import { UnauthorizedComponent } from './shared/unauthorized/unauthorized.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  
  { path: 'register', component: RegisterComponent },

  {
    path: 'admin-dashboard',
    component: AdminDashboardComponent,
    canActivate: [authGuard, roleGuard(['ADMIN'])],
  },
  {
    path: 'user-dashboard',
    component: UserDashboardComponent,
    canActivate: [authGuard, roleGuard(['CUSTOMER'])],
  },
  {
    path: 'unauthorized',
    component: UnauthorizedComponent,
  },

  {
    path: 'services',
    loadChildren: () => import('./services/services.routes').then(m => m.servicesRoutes),
  },

  {
  path: 'bookings',
  loadChildren: () => import('../app/bookings/booking.routes').then((m) => m.bookingsRoutes),
  },


  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' },
];
