import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Itinerary } from '../models/itinerary.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ItineraryService {
  private apiUrl = `${environment.apiUrl}/api/itineraries`;

  constructor(private http: HttpClient) {}

  getAllItineraries(): Observable<Itinerary[]> {
    return this.http.get<Itinerary[]>(this.apiUrl);
  }

  getItineraryById(id: number): Observable<Itinerary> {
    return this.http.get<Itinerary>(`${this.apiUrl}/${id}`);
  }

  createItinerary(itinerary: Itinerary): Observable<Itinerary> {
    return this.http.post<Itinerary>(this.apiUrl, itinerary);
  }

  updateItinerary(id: number, itinerary: Itinerary): Observable<Itinerary> {
    return this.http.put<Itinerary>(`${this.apiUrl}/${id}`, itinerary);
  }

  deleteItinerary(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}

