import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ItineraryService } from '../../services/itinerary.service';
import { Itinerary } from '../../models/itinerary.model';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-itinerary-details',
  templateUrl: './itinerary-details.component.html',
  styleUrls: ['./itinerary-details.component.scss']
})
export class ItineraryDetailsComponent implements OnInit {
  itinerary: Itinerary | null = null;
  loading = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private itineraryService: ItineraryService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadItinerary(+id);
    }
  }

  loadItinerary(id: number): void {
    this.loading = true;
    this.itineraryService.getItineraryById(id).subscribe({
      next: (data) => {
        this.itinerary = data;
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

  editItinerary(): void {
    if (this.itinerary?.id) {
      this.router.navigate(['/itineraries', this.itinerary.id, 'edit']);
    }
  }

  deleteItinerary(): void {
    if (this.itinerary?.id && confirm('Are you sure you want to delete this itinerary?')) {
      this.itineraryService.deleteItinerary(this.itinerary.id).subscribe({
        next: () => {
          this.snackBar.open('Itinerary deleted successfully', 'Close', {
            duration: 3000
          });
          this.router.navigate(['/itineraries']);
        },
        error: (error) => {
          console.error('Error deleting itinerary:', error);
          this.snackBar.open('Error deleting itinerary', 'Close', {
            duration: 3000
          });
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/itineraries']);
  }
}

