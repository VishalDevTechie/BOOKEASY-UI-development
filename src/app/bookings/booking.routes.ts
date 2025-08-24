import { Routes } from '@angular/router';
import { BookingFormComponent } from './booking-form/booking-form.component';
import { BookingListComponent } from './booking-list/booking-list.component';
import { BookingDetailComponent } from './booking-detail/booking-detail.component';
import { authGuard } from '../core/auth.guard';

export const bookingsRoutes: Routes = [
  {
    path: '',
    component: BookingListComponent,
    canActivate: [authGuard]
  },
  {
    path: 'book/:serviceId',
    component: BookingFormComponent,
    canActivate: [authGuard]
  },
  {
    path: ':id',
    component: BookingDetailComponent,
    canActivate: [authGuard]
  }
];
