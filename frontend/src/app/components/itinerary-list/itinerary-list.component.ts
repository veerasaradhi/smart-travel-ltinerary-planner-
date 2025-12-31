import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ItineraryService } from '../../services/itinerary.service';
import { Itinerary } from '../../models/itinerary.model';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-itinerary-list',
  templateUrl: './itinerary-list.component.html',
  styleUrls: ['./itinerary-list.component.scss']
})
export class ItineraryListComponent implements OnInit {
  itineraries: Itinerary[] = [];
  loading = false;

  constructor(
    private itineraryService: ItineraryService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadItineraries();
  }

  loadItineraries(): void {
    this.loading = true;
    this.itineraryService.getAllItineraries().subscribe({
      next: (data) => {
        this.itineraries = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading itineraries:', error);
        this.snackBar.open('Error loading itineraries', 'Close', {
          duration: 3000
        });
        this.loading = false;
      }
    });
  }

  viewItinerary(id: number | undefined): void {
    if (id) {
      this.router.navigate(['/itineraries', id]);
    }
  }

  editItinerary(id: number | undefined): void {
    if (id) {
      this.router.navigate(['/itineraries', id, 'edit']);
    }
  }

  deleteItinerary(id: number | undefined): void {
    if (id && confirm('Are you sure you want to delete this itinerary?')) {
      this.itineraryService.deleteItinerary(id).subscribe({
        next: () => {
          this.snackBar.open('Itinerary deleted successfully', 'Close', {
            duration: 3000
          });
          this.loadItineraries();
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

  createNewItinerary(): void {
    this.router.navigate(['/itineraries/new']);
  }
}

