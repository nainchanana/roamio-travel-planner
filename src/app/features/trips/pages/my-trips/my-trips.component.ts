import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { TripService } from '../../services/trip.service';
import { Trip } from '../../models/trip.model';

@Component({
  selector: 'app-my-trips',
  standalone: true,
  imports: [CommonModule],   // ✅ FIXED
  templateUrl: './my-trips.component.html',
  styleUrls: ['./my-trips.component.css']
})
export class MyTripsComponent implements OnInit {

  trips: Trip[] = [];
  selectedTrip: Trip | null = null;

  constructor(
    private tripService: TripService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.queryParamMap.subscribe(params => {
      const id = params.get('tripId');

      if (id) {
        this.loadSingleTrip(+id);
      } else {
        this.loadAllTrips();
      }
    });
  }

  loadAllTrips(): void {
    this.tripService.getTrips().subscribe({
      next: trips => {
        this.trips = trips;
        this.selectedTrip = null;
      }
    });
  }

  loadSingleTrip(id: number): void {
    this.tripService.getTrip(id).subscribe({
      next: trip => {
        this.selectedTrip = trip;
      },
      error: () => {
        this.router.navigate(['/my-trips']);
      }
    });
  }

  editTrip(trip: Trip) {
    this.router.navigate(['/trip-options'], {
      queryParams: { tripId: trip.id }
    });
  }

  deleteTrip(trip: Trip) {
    if (!trip.id) return;

    const ok = confirm(`Delete "${trip.title}"?`);
    if (!ok) return;

    this.tripService.deleteTrip(trip.id).subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: e => console.error(e)
    });
  }

  backToDashboard() {
    this.router.navigate(['/dashboard']);
  }
}
