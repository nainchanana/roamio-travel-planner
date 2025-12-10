import { Component, ElementRef, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { TripService } from '../../services/trip.service';
import { Trip } from '../../models/trip.model';

interface DestinationCard {
  name: string;
  img: string;
}

@Component({
  standalone: true,
  selector: 'app-dashboard',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})
export class DashboardComponent implements OnInit {

  userName = localStorage.getItem('fullName') || 'Traveler';

  // DESTINATION CARDS
  destinations: DestinationCard[] = [
    { name: 'Canada',      img: 'assets/images/countries/canada.jpg' },
    { name: 'India',       img: 'assets/images/countries/india.jpg' },
    { name: 'Italy',       img: 'assets/images/countries/italy.jpg' },
    { name: 'Russia',      img: 'assets/images/countries/russia.jpg' },
    { name: 'Switzerland', img: 'assets/images/countries/switzerland.jpg' },
    { name: 'China',       img: 'assets/images/countries/china.jpg' },
    { name: 'Dubai',       img: 'assets/images/countries/dubai.jpg' },
    { name: 'Australia',   img: 'assets/images/countries/australia.jpg' },
  ];

  openCountry(name: string) {
    this.router.navigate(['/country', name]);
  }

  // DROPDOWN OPTIONS
  countryList = [
    'Canada', 'India', 'Italy', 'Russia',
    'Switzerland', 'China', 'Dubai', 'Australia'
  ];

  budgetOptions = ['$700', '$1000', '$1500', '$2000'];

  // USER-SELECTED FILTERS
  selectedDestination: string | null = null;
  selectedBudget: string | null = null;
  startDate: string | null = null;
  endDate: string | null = null;

  adults = 1;
  children = 0;

  // DROPDOWN STATE
  showDestination = false;
  showBudget = false;
  showDates = false;
  showTravellers = false;

  // TRIPS LOADED FROM BACKEND
  trips: Trip[] = [];

  constructor(
    private router: Router,
    private eRef: ElementRef,
    private tripService: TripService
  ) {}

  // ==========================
  // LIFECYCLE
  // ==========================
  ngOnInit(): void {
    this.loadTrips();
  }

  private loadTrips(): void {
    this.tripService.getTrips().subscribe({
      next: (backendTrips: Trip[]) => {
        this.trips = backendTrips;
      },
      error: err => console.error('Failed to load trips', err)
    });
  }

  get totalTravellers(): number {
    return (this.adults || 0) + (this.children || 0);
  }

  // ======================
  // CLICK OUTSIDE MENUS
  // ======================
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (!this.eRef.nativeElement.contains(event.target)) {
      this.showDestination = false;
      this.showBudget = false;
      this.showDates = false;
      this.showTravellers = false;
    }
  }

  // ======================
  // DROPDOWN HANDLERS
  // ======================
  toggleDestination() {
    this.showDestination = !this.showDestination;
    this.closeOtherMenus('destination');
  }

  selectDestination(country: string) {
    this.selectedDestination = country;
    this.showDestination = false;
  }

  toggleDates() {
    this.showDates = !this.showDates;
    this.closeOtherMenus('dates');
  }

  applyDates() {
    this.showDates = false;
  }

  toggleBudget() {
    this.showBudget = !this.showBudget;
    this.closeOtherMenus('budget');
  }

  selectBudget(amount: string) {
    this.selectedBudget = amount;
    this.showBudget = false;
  }

  toggleTravellers() {
    this.showTravellers = !this.showTravellers;
    this.closeOtherMenus('travellers');
  }

  closeTravellers() {
    this.showTravellers = false;
  }

  changeAdults(delta: number) {
    const next = this.adults + delta;
    this.adults = next < 1 ? 1 : next;
  }

  changeChildren(delta: number) {
    const next = this.children + delta;
    this.children = next < 0 ? 0 : next;
  }

  private closeOtherMenus(except: string) {
    if (except !== 'destination') this.showDestination = false;
    if (except !== 'dates') this.showDates = false;
    if (except !== 'budget') this.showBudget = false;
    if (except !== 'travellers') this.showTravellers = false;
  }

  // ======================
  // TRIP ACTIONS
  // ======================

  // ✔️ VIEW TRIP DETAILS
  viewTrip(id: number | undefined) {
    if (!id) return;
    this.router.navigate(['/my-trips'], { queryParams: { tripId: id } });
  }

  // ✔️ EDIT TRIP
  editTrip(id: number | undefined) {
    if (!id) return;
    this.router.navigate(['/trip-options'], { queryParams: { tripId: id } });
  }

  // ✔️ DELETE TRIP
  deleteTrip(id: number | undefined) {
    if (!id) return;

    const ok = confirm('Are you sure you want to delete this trip?');
    if (!ok) return;

    this.tripService.deleteTrip(id).subscribe({
      next: () => {
        this.trips = this.trips.filter(t => t.id !== id);
      },
      error: err => console.error('Failed to delete trip', err)
    });
  }

  // ======================
  // SEARCH ROUTE
  // ======================
  onSearch(): void {
    this.router.navigate(['/trip-options'], {
      queryParams: {
        destination: this.selectedDestination || null,
        startDate: this.startDate || null,
        endDate: this.endDate || null,
        budget: this.selectedBudget || null,
        travellers: this.totalTravellers || 1
      }
    });
  }

  goToTripOptions() {
    this.router.navigate(['/trip-options']);
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/auth/login']);
  }
}
