import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { TripService } from '../../services/trip.service';
import { Trip } from '../../models/trip.model';

@Component({
  selector: 'app-trip-options',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './trip-options.component.html',
  styleUrls: ['./trip-options.component.css'],
})
export class TripOptionsComponent implements OnInit {

  // form fields
  title = '';
  startDate = '';
  endDate = '';
  travelers = 1;
  budget: number | null = null;
  theme = '';
  destinationCountry = '';
  destinationCity = '';
  notes = '';

  isSaving = false;
  saveError: string | null = null;
  saveSuccess: string | null = null;

  // edit mode
  isEditMode = false;
  editingTripId: number | null = null;

  constructor(
    private tripService: TripService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Check if we came here with ?tripId= to edit
    this.route.queryParamMap.subscribe(params => {
      const idParam = params.get('tripId');
      if (idParam) {
        this.isEditMode = true;
        this.editingTripId = +idParam;
        this.loadTripForEdit(this.editingTripId);
      }
    });
  }

    private loadTripForEdit(id: number): void {
    this.tripService.getTrip(id).subscribe({
        next: (trip: Trip) => {

        const toDate = (value: any) => {
            if (!value) return '';
            // If backend sends "2025-12-10T00:00:00", this extracts "2025-12-10"
            return value.toString().split('T')[0];
        };

        this.title = trip.title;
        this.startDate = toDate(trip.startDate);
        this.endDate = toDate(trip.endDate);

        this.travelers = trip.travelers;
        this.budget = trip.budget ?? null;
        this.theme = trip.theme ?? '';
        this.destinationCountry = trip.destinationCountry ?? '';
        this.destinationCity = trip.destinationCity ?? '';
        this.notes = trip.notes ?? '';
        },
        error: (err) => {
        console.error('Failed to load trip for edit', err);
        this.saveError = 'Could not load trip for editing.';
        }
    });
    }


  saveTrip(): void {
    this.saveError = null;
    this.saveSuccess = null;

    if (!this.title || !this.startDate || !this.endDate) {
      this.saveError = 'Please fill in at least the trip name, start date, and end date.';
      return;
    }

    const trip: Trip = {
      title: this.title,
      startDate: this.startDate,
      endDate: this.endDate,
      travelers: this.travelers || 1,
      budget: this.budget ?? undefined,
      theme: this.theme || undefined,
      destinationCountry: this.destinationCountry || undefined,
      destinationCity: this.destinationCity || undefined,
      notes: this.notes || undefined,
    };

    this.isSaving = true;

    const request$ = this.isEditMode && this.editingTripId != null
      ? this.tripService.updateTrip(this.editingTripId, trip)
      : this.tripService.createTrip(trip);

    request$.subscribe({
      next: () => {
        this.isSaving = false;
        this.saveSuccess = this.isEditMode
          ? 'Trip updated successfully! 🎉'
          : 'Trip created successfully! 🎉';

        // after save or update → go to My Trips
        this.router.navigate(['/my-trips']);
      },
      error: (err) => {
        console.error(err);
        this.isSaving = false;
        this.saveError = 'Could not save trip. Please try again.';
      }
    });
  }
}
