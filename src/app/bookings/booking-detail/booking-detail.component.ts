import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BookingService } from '../booking.service';
import { CommonModule } from '@angular/common';
import { MatCardTitle, MatCard } from '@angular/material/card';
import { MatListItem, MatList } from '@angular/material/list';

@Component({
  selector: 'app-booking-detail',
  standalone: true,
  imports: [CommonModule,MatListItem,MatList,MatCardTitle,MatCard,
      CommonModule],
  templateUrl: './booking-detail.component.html',
  styleUrl: './booking-detail.component.scss'
})
export class BookingDetailComponent implements OnInit {
  bookingId!: string;
  booking: any;

  constructor(
    private route: ActivatedRoute,
    private bookingService: BookingService
  ) {}

  ngOnInit(): void {
    this.bookingId = this.route.snapshot.paramMap.get('id')!;
    this.bookingService.getMyBookings().subscribe(data => {
      this.booking = data;
    });
  }
}
