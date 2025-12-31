import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ItineraryService } from '../../services/itinerary.service';
import { Itinerary, Activity } from '../../models/itinerary.model';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-itinerary-creation',
  templateUrl: './itinerary-creation.component.html',
  styleUrls: ['./itinerary-creation.component.scss']
})
export class ItineraryCreationComponent implements OnInit {
  itineraryForm: FormGroup;
  submitting = false;

  constructor(
    private fb: FormBuilder,
    private itineraryService: ItineraryService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.itineraryForm = this.createForm();
  }

  ngOnInit(): void {
    // Add initial activity
    this.addActivity();
  }

  createForm(): FormGroup {
    return this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      destination: ['', [Validators.required]],
      startDate: ['', [Validators.required]],
      endDate: ['', [Validators.required]],
      activities: this.fb.array([])
    });
  }

  get activitiesFormArray(): FormArray {
    return this.itineraryForm.get('activities') as FormArray;
  }

  createActivityFormGroup(): FormGroup {
    return this.fb.group({
      name: ['', [Validators.required]],
      description: ['', [Validators.required]],
      startTime: ['', [Validators.required]],
      endTime: ['', [Validators.required]],
      location: ['', [Validators.required]],
      cost: [0, [Validators.min(0)]],
      notes: ['']
    });
  }

  addActivity(): void {
    this.activitiesFormArray.push(this.createActivityFormGroup());
  }

  removeActivity(index: number): void {
    if (this.activitiesFormArray.length > 1) {
      this.activitiesFormArray.removeAt(index);
    } else {
      this.snackBar.open('At least one activity is required', 'Close', {
        duration: 3000
      });
    }
  }

  onSubmit(): void {
    if (this.itineraryForm.valid) {
      this.submitting = true;
      const formValue = this.itineraryForm.value;
      
      const itinerary: Itinerary = {
        title: formValue.title,
        description: formValue.description,
        destination: formValue.destination,
        startDate: new Date(formValue.startDate).toISOString().split('T')[0],
        endDate: new Date(formValue.endDate).toISOString().split('T')[0],
        activities: formValue.activities.map((activity: any) => ({
          name: activity.name,
          description: activity.description,
          startTime: activity.startTime,
          endTime: activity.endTime,
          location: activity.location,
          cost: activity.cost || 0,
          notes: activity.notes || ''
        }))
      };

      this.itineraryService.createItinerary(itinerary).subscribe({
        next: (createdItinerary) => {
          this.snackBar.open('Itinerary created successfully!', 'Close', {
            duration: 3000
          });
          this.router.navigate(['/itineraries', createdItinerary.id]);
        },
        error: (error) => {
          console.error('Error creating itinerary:', error);
          this.snackBar.open('Error creating itinerary', 'Close', {
            duration: 3000
          });
          this.submitting = false;
        }
      });
    } else {
      this.markFormGroupTouched(this.itineraryForm);
      this.snackBar.open('Please fill in all required fields', 'Close', {
        duration: 3000
      });
    }
  }

  markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();

      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      } else if (control instanceof FormArray) {
        control.controls.forEach((arrayControl: any) => {
          if (arrayControl instanceof FormGroup) {
            this.markFormGroupTouched(arrayControl);
          } else {
            arrayControl.markAsTouched();
          }
        });
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/itineraries']);
  }
}

