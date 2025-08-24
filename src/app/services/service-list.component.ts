import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ServiceService } from './service.service';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-service-list',
  standalone: true,
  imports: [CommonModule,
    MatDividerModule,
    MatButtonModule,
    MatIconModule,
    MatListModule,
    MatCardModule 
  ],
  templateUrl: './service-list.component.html',
  styleUrl: './service-list.component.scss'
})
export class ServiceListComponent implements OnInit{

  services: any[]= [];
  
  constructor(private serviceService: ServiceService, private router: Router) {}

  ngOnInit(): void {
    this.serviceService.getAll().subscribe({
      next: (data) => this.services = data,
      error: (err)=> console.error('Error Fetching Services',err)
    });
  }

  viewDetails(serviceId: number){
    this.router.navigate(['/services',serviceId])
  }
}
