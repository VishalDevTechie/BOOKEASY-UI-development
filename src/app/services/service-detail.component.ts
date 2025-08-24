import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ServiceService } from './service.service';
import { Service } from './services.model';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-service-detail',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './service-detail.component.html',
  styleUrl: './service-detail.component.scss'
})
export class ServiceDetailComponent implements OnInit{
  service?: Service;
  loading = true;
  error?: string;

  constructor(private route: ActivatedRoute, private serviceService: ServiceService) {}


  ngOnInit(): void {
    const serviceId = this.route.snapshot.paramMap.get('id');
    if (serviceId) {
      this.serviceService.getById(serviceId).subscribe({
        next: (data) => {this.service = data,
        this.loading = false;       
        },
        error: (err) => {
          console.error('Error loading service', err)
          this.loading = false;
        }
      });
    }

  }

}
