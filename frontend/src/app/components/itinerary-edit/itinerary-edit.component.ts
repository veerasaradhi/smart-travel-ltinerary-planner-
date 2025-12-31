import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ItineraryService } from '../../services/itinerary.service';
import { Itinerary, Activity } from '../../models/itinerary.model';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-itinerary-edit',
  templateUrl: './itinerary-edit.component.html',
  styleUrls: ['./itinerary-edit.component.scss']
})
export class ItineraryEditComponent implements OnInit {
  itineraryForm: FormGroup;
  itineraryId: number | null = null;
  loading = false;
  submitting = false;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private itineraryService: ItineraryService,
    private snackBar: MatSnackBar
  ) {
    this.itineraryForm = this.createForm();
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.itineraryId = +id;
      this.loadItinerary(this.itineraryId);
    } else {
      this.router.navigate(['/itineraries']);
    }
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

  loadItinerary(id: number): void {
    this.loading = true;
    this.itineraryService.getItineraryById(id).subscribe({
      next: (itinerary) => {
        this.populateForm(itinerary);
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading itinerary:', error);
        this.snackBar.open('Error loading itinerary', 'Close', {
          duration: 3000
        });
        this.loading = false;
        this.router.navigate(['/itineraries']);
      }
    });
  }

  populateForm(itinerary: Itinerary): void {
    this.itineraryForm.patchValue({
      title: itinerary.title,
      description: itinerary.description,
      destination: itinerary.destination,
      startDate: new Date(itinerary.startDate),
      endDate: new Date(itinerary.endDate)
    });

    // Clear existing activities
    while (this.activitiesFormArray.length !== 0) {
      this.activitiesFormArray.removeAt(0);
    }

    // Populate activities
    if (itinerary.activities && itinerary.activities.length > 0) {
      itinerary.activities.forEach(activity => {
        this.activitiesFormArray.push(this.createActivityFormGroupFromActivity(activity));
      });
    } else {
      this.addActivity();
    }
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

  createActivityFormGroupFromActivity(activity: Activity): FormGroup {
    return this.fb.group({
      name: [activity.name, [Validators.required]],
      description: [activity.description, [Validators.required]],
      startTime: [activity.startTime, [Validators.required]],
      endTime: [activity.endTime, [Validators.required]],
      location: [activity.location, [Validators.required]],
      cost: [activity.cost || 0, [Validators.min(0)]],
      notes: [activity.notes || '']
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
    if (this.itineraryForm.valid && this.itineraryId) {
      this.submitting = true;
      const formValue = this.itineraryForm.value;
      
      const itinerary: Itinerary = {
        id: this.itineraryId,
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

      this.itineraryService.updateItinerary(this.itineraryId, itinerary).subscribe({
        next: (updatedItinerary) => {
          this.snackBar.open('Itinerary updated successfully!', 'Close', {
            duration: 3000
          });
          this.router.navigate(['/itineraries', updatedItinerary.id]);
        },
        error: (error) => {
          console.error('Error updating itinerary:', error);
          this.snackBar.open('Error updating itinerary', 'Close', {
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
    if (this.itineraryId) {
      this.router.navigate(['/itineraries', this.itineraryId]);
    } else {
      this.router.navigate(['/itineraries']);
    }
  }
}

