import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  email = '';
  password = '';
  isLoading = false;
  errorMessage: string | null = null;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  login() {
    this.errorMessage = null;

    if (!this.email || !this.password) {
      this.errorMessage = 'Please enter both email and password.';
      return;
    }

    this.isLoading = true;

    this.authService.login({ email: this.email, password: this.password })
      .subscribe({
        next: () => {
          this.isLoading = false;

          // Save login state
          localStorage.setItem('loggedIn', 'true');
          localStorage.setItem('email', this.email);

          // Redirect to dashboard
          this.router.navigate(['/trips']);
        },
        error: () => {
          this.isLoading = false;
          this.errorMessage = 'Invalid login. Please try again.';
        }
      });
  }

  goToRegister() {
    this.router.navigate(['/auth/register']);
  }
}
