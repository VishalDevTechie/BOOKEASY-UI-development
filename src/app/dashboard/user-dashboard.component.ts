import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCard, MatCardContent, MatCardHeader, MatCardModule, MatCardTitle } from '@angular/material/card';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { ChartData } from 'chart.js';
import { NgChartsModule } from 'ng2-charts';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [RouterModule, MatButtonModule, MatCard, MatCardTitle, MatIcon, MatCardContent, MatCardHeader, NgChartsModule, MatButtonModule, MatIconModule, MatCardModule],
  templateUrl: './user-dashboard.component.html',
  styleUrl: './user-dashboard.component.scss'
})
export class UserDashboardComponent {
  totalBookings = 8;
  servicesUsed = 3;

  userChartData = [
    { data: [1, 3, 2, 4], label: 'My Bookings' }
  ];

  userChartLabels = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
}
