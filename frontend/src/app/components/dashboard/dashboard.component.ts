import { Component, OnInit } from '@angular/core';
import { ItineraryService } from '../../services/itinerary.service';
import { Itinerary } from '../../models/itinerary.model';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  itineraries: Itinerary[] = [];
  loading = false;
  
  // Statistics
  totalItineraries = 0;
  totalActivities = 0;
  totalCost = 0;
  averageActivitiesPerItinerary = 0;
  mostPopularDestination = '';
  upcomingItineraries: Itinerary[] = [];

  constructor(
    private itineraryService: ItineraryService,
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
        this.calculateStatistics();
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading itineraries:', error);
        this.snackBar.open('Error loading dashboard data', 'Close', {
          duration: 3000
        });
        this.loading = false;
      }
    });
  }

  calculateStatistics(): void {
    this.totalItineraries = this.itineraries.length;
    
    // Calculate total activities and cost
    let totalActivitiesCount = 0;
    let totalCostSum = 0;
    const destinationCount: { [key: string]: number } = {};
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    this.itineraries.forEach(itinerary => {
      // Count activities
      if (itinerary.activities) {
        totalActivitiesCount += itinerary.activities.length;
        
        // Sum costs
        itinerary.activities.forEach(activity => {
          if (activity.cost) {
            totalCostSum += activity.cost;
          }
        });
      }

      // Count destinations
      if (itinerary.destination) {
        destinationCount[itinerary.destination] = (destinationCount[itinerary.destination] || 0) + 1;
      }

      // Find upcoming itineraries
      const startDate = new Date(itinerary.startDate);
      if (startDate >= today) {
        this.upcomingItineraries.push(itinerary);
      }
    });

    this.totalActivities = totalActivitiesCount;
    this.totalCost = totalCostSum;
    this.averageActivitiesPerItinerary = this.totalItineraries > 0 
      ? Math.round((totalActivitiesCount / this.totalItineraries) * 10) / 10 
      : 0;

    // Find most popular destination
    let maxCount = 0;
    let popularDest = '';
    Object.keys(destinationCount).forEach(dest => {
      if (destinationCount[dest] > maxCount) {
        maxCount = destinationCount[dest];
        popularDest = dest;
      }
    });
    this.mostPopularDestination = popularDest || 'N/A';

    // Sort upcoming itineraries by date
    this.upcomingItineraries.sort((a, b) => {
      return new Date(a.startDate).getTime() - new Date(b.startDate).getTime();
    });
  }
}

