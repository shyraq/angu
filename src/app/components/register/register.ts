import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButton } from '@angular/material/button';
import { AuthService } from '../../service/auth-service';
import { apiError } from '../../service/api-error';

const MIN_PASSWORD_LENGTH = 6;

@Component({
  imports: [FormsModule, RouterLink, MatCardModule, MatFormFieldModule, MatInputModule, MatButton],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {
  private auth = inject(AuthService);
  private router = inject(Router);

  readonly minPasswordLength = MIN_PASSWORD_LENGTH;

  username = '';
  password = '';
  confirm = '';
  fio = '';
  group = '';
  phoneNumber = '';

  error = signal('');
  loading = signal(false);

  constructor() {
    const user = this.auth.user();
    if (user) {
      this.router.navigate([this.auth.homeRoute(user.role)]);
    }
  }

  get mismatch(): boolean {
    return !!this.confirm && this.password !== this.confirm;
  }

  get valid(): boolean {
    return !!this.username.trim()
      && this.password.length >= MIN_PASSWORD_LENGTH
      && this.password === this.confirm
      && !!this.fio.trim()
      && !!this.group.trim();
  }

  submit(): void {
    if (!this.valid || this.loading()) {
      return;
    }
    this.error.set('');
    this.loading.set(true);

    this.auth.register({
      username: this.username.trim(),
      password: this.password,
      fio: this.fio.trim(),
      group: this.group.trim(),
      phoneNumber: this.phoneNumber.trim()
    }).subscribe({
      next: user => this.router.navigate([this.auth.homeRoute(user.role)]),
      error: err => {
        this.loading.set(false);
        this.error.set(apiError(err));
      }
    });
  }
}
