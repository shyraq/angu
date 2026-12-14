import { Component, inject, input } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButton } from '@angular/material/button';
import { AuthService } from '../../service/auth-service';

@Component({
  imports: [MatToolbarModule, MatButton],
  selector: 'app-page-header',
  template: `
    <mat-toolbar>
      <span>{{ title() }}</span>
      <span class="spacer"></span>
      <span class="user">{{ auth.user()?.username }}</span>
      <button mat-raised-button (click)="auth.logout()">Logout</button>
    </mat-toolbar>
  `,
  styles: [`
    .spacer { flex: 1 1 auto; }
    .user { margin-right: 16px; }
  `],
})
export class PageHeader {
  auth = inject(AuthService);
  title = input.required<string>();
}
