import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButton } from '@angular/material/button';
import { AuthService } from '../../service/auth-service';
import { apiError } from '../../service/api-error';

@Component({
  imports: [FormsModule, RouterLink, MatCardModule, MatFormFieldModule, MatInputModule, MatButton],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private auth = inject(AuthService);
  private router = inject(Router);

  username = '';
  password = '';
  error = signal('');

  constructor() {
    const user = this.auth.user();
    if (user) {
      this.router.navigate([this.auth.homeRoute(user.role)]);
    }
  }

  submit(): void {
    if (!this.username.trim() || !this.password) {
      return;
    }
    this.error.set('');

    this.auth.login(this.username.trim(), this.password).subscribe({
      next: user => this.router.navigate([this.auth.homeRoute(user.role)]),
      error: err => this.error.set(apiError(err))
    });
  }
}
