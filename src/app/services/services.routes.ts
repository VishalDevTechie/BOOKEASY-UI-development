// src/app/services/services.routes.ts
import { Routes } from '@angular/router';
import { authGuard } from '../core/auth.guard';
import { roleGuard } from '../core/role.guard';

import { ServiceListComponent } from './service-list.component';
import { ServiceDetailComponent } from './service-detail.component';
import { ServiceFormComponent } from './service-form.component';

export const servicesRoutes: Routes = [
  {
    path: '',
    component: ServiceListComponent,
    canActivate: [authGuard],
  },
  {
    path: 'new',
    component: ServiceFormComponent,
    canActivate: [authGuard, roleGuard(['ADMIN'])],
  },
  {
    path: ':id',
    component: ServiceDetailComponent,
    canActivate: [authGuard],
  },
  {
    path: ':id/edit',
    component: ServiceFormComponent,
    canActivate: [authGuard, roleGuard(['ADMIN'])],
  },
];
