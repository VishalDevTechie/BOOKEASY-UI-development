import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { BookingService } from '../booking.service';
import { ServiceService } from '../../services/service.service';
import { Service } from '../../services/services.model';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmationDialogComponent } from '../confirmation-dialog.component';

import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-booking-form',
  standalone: true,
  templateUrl: './booking-form.component.html',
  styleUrls: ['./booking-form.component.scss'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    ConfirmationDialogComponent,
    RouterModule
  ]
})
export class BookingFormComponent implements OnInit {
  bookingForm!: FormGroup;
  serviceId!: string;
  service!: Service;
  loading = true;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private serviceService: ServiceService,
    private bookingService: BookingService,
    private dialog: MatDialog // 👈 injected here
  ) {}

  ngOnInit(): void {
    this.serviceId = this.route.snapshot.paramMap.get('serviceId')!;
    this.initForm();

    this.serviceService.getById(this.serviceId).subscribe({
      next: (res) => {
        this.service = res;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  private initForm(): void {
    this.bookingForm = this.fb.group({
      date: ['', Validators.required],
      startTime: ['', Validators.required],
      endTime: ['', Validators.required]
    });
  }

  confirmBooking(): void {
    if (this.bookingForm.invalid) return;

    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      data: { message: 'Do you want to confirm the booking?' }
    });

    dialogRef.afterClosed().subscribe((confirmed: boolean) => {
      if (!confirmed) return;

      const { date, startTime, endTime } = this.bookingForm.value;

      const payload = {
        serviceId: this.serviceId,
        date,
        timeRange: {
          startTime,
          endTime
        }
      };

      this.bookingService.createBooking(payload).subscribe({
        next: () => {
          this.router.navigate(['/bookings']);
        },
        error: (err) => {
          console.error('Booking failed', err);
        }
      });
    });
  }
}
