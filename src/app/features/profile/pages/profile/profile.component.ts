import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css'],
})
export class ProfileComponent {
  fullName = localStorage.getItem('fullName') || 'Traveler';
  email = localStorage.getItem('email') || 'traveler@example.com';
}
