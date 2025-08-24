// src/app/services/service-form.component.ts
import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ServiceService } from './service.service';
import { Service } from './services.model';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardContent } from '@angular/material/card';
import { MatCardTitle } from '@angular/material/card';
import { MatCard } from '@angular/material/card';
@Component({
  selector: 'app-service-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatCardContent,
    MatCardTitle,
    MatCard
  ],
  templateUrl: './service-form.component.html',
  styleUrl: './service-form.component.scss'

})
export class ServiceFormComponent implements OnInit {
  form: FormGroup;
  isEditMode = false;
  serviceId: string | null = null;

  get availabilitySlots(): FormArray {
    return this.form.get('availabilitySlots') as FormArray;
  }

  constructor(
    private fb: FormBuilder,
    private serviceService: ServiceService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.form = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      basePrice: [0, Validators.required],
      type: ['ROOM', Validators.required],
      availabilitySlots: this.fb.array([]),
    });
  }

  ngOnInit(): void {
    this.serviceId = this.route.snapshot.paramMap.get('id');
    if (this.serviceId) {
      this.isEditMode = true;
      this.serviceService.getById(this.serviceId).subscribe((data) => {
        this.form.patchValue({
          title: data.title,
          description: data.description,
          basePrice: data.basePrice,
          type: data.type,
        });

        data.availabilitySlots.forEach(slot => {
          const slotGroup = this.fb.group({
            date: [slot.date, Validators.required],
            timeRanges: this.fb.array([]),
          });

          slot.timeRanges.forEach(tr => {
            (slotGroup.get('timeRanges') as FormArray).push(
              this.fb.group({
                startTime: [tr.startTime],
                endTime: [tr.endTime],
              })
            );
          });

          this.availabilitySlots.push(slotGroup);
        });
      });
    }
  }

  createSlot(): FormGroup {
    return this.fb.group({
      date: ['', Validators.required],
      timeRanges: this.fb.array([this.createTimeRange()]),
    });
  }

  createTimeRange(): FormGroup {
    return this.fb.group({
      startTime: [''],
      endTime: [''],
    });
  }

  addSlot() {
    this.availabilitySlots.push(this.createSlot());
  }

  removeSlot(index: number) {
    this.availabilitySlots.removeAt(index);
  }

  addTimeRange(slotIndex: number) {
    const timeRanges = this.getTimeRanges(slotIndex);
    timeRanges.push(this.createTimeRange());
  }

  removeTimeRange(slotIndex: number, rangeIndex: number) {
    const timeRanges = this.getTimeRanges(slotIndex);
    timeRanges.removeAt(rangeIndex);
  }

  getTimeRanges(slotIndex: number): FormArray {
    return (this.availabilitySlots.at(slotIndex).get('timeRanges') as FormArray);
  }

  submit() {
    if (this.form.valid) {
      const payload = this.form.value as Service;
      const action = this.isEditMode
        ? this.serviceService.update(this.serviceId!, payload)
        : this.serviceService.create(payload);

      action.subscribe(() => this.router.navigate(['/services']));
    }
  }
}
