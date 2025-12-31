export interface Activity {
  id?: number;
  name: string;
  description: string;
  startTime: string;
  endTime: string;
  location: string;
  cost?: number;
  notes?: string;
}

export interface Itinerary {
  id?: number;
  title: string;
  description: string;
  destination: string;
  startDate: string;
  endDate: string;
  activities: Activity[];
  createdAt?: string;
  updatedAt?: string;
}

