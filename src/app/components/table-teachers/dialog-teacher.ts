import { Component, computed, inject, signal } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButton } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { Teacher } from '../../models/teacher';
import { BaseService } from '../../service/base-service';

@Component({
  imports: [
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatButton
  ],
  selector: 'app-dialog-teacher',
  template: `
    <h1 mat-dialog-title>{{ isNew ? 'Add teacher' : 'Edit teacher' }}</h1>
    <div mat-dialog-content class="dialog-form">
      <mat-form-field class="full-width-input">
        <mat-label>Full name</mat-label>
        <input matInput type="text" placeholder="Full name of teacher"
               [(ngModel)]="editingTeacher.fio" required>
      </mat-form-field>

      @if (isNew) {
        <mat-form-field class="full-width-input">
          <mat-label>Username</mat-label>
          <input matInput type="text" placeholder="Login of the teacher"
                 [(ngModel)]="editingTeacher.user.username" required>
        </mat-form-field>
      }

      <mat-form-field class="full-width-input">
        <mat-label>{{ isNew ? 'Password' : 'New password (optional)' }}</mat-label>
        <input matInput type="password" autocomplete="new-password"
               [(ngModel)]="editingTeacher.user.password">
      </mat-form-field>

      <mat-form-field class="full-width-input">
        <mat-label>Groups</mat-label>
        <mat-select multiple [(ngModel)]="selectedGroups">
          @for (g of options(); track g) {
            <mat-option [value]="g">{{ g }}</mat-option>
          }
        </mat-select>
      </mat-form-field>

      <div class="add-group">
        <mat-form-field class="grow">
          <mat-label>New group</mat-label>
          <input matInput type="text" placeholder="Ex. BMV-242"
                 [(ngModel)]="newGroup" (keyup.enter)="addGroup()">
        </mat-form-field>
        <button mat-stroked-button [disabled]="!newGroup.trim()" (click)="addGroup()">Add</button>
      </div>
    </div>
    <div mat-dialog-actions>
      <button mat-raised-button (click)="onNoClick()">Cancel</button>
      <button class="right-align" mat-raised-button color="primary" [disabled]="!valid"
              (click)="save()">{{ isNew ? 'Add' : 'Save' }}</button>
    </div>
  `,
  styles: [`
    .right-align { margin: 0 0 0 auto !important; }
    .dialog-form { display: flex; flex-direction: column; padding-top: 8px; }
    .full-width-input { width: 100%; }
    .add-group { display: flex; align-items: center; gap: 8px; }
    .grow { flex: 1 1 auto; }
  `],
})
export class DialogTeacher {
  private dialogRef = inject(MatDialogRef<DialogTeacher>);
  private baseService = inject(BaseService);
  data = inject<Teacher | null>(MAT_DIALOG_DATA);

  editingTeacher: Teacher = this.data
    ? { ...this.data, groups: [...this.data.groups], user: { ...this.data.user, password: '' } }
    : new Teacher();

  selectedGroups: string[] = [...this.editingTeacher.groups];
  newGroup = '';

  private known = signal<string[]>([...this.editingTeacher.groups]);
  options = computed(() => [...this.known()].sort((a, b) => a.localeCompare(b)));

  constructor() {
    this.baseService.getGroups().subscribe({
      next: groups => this.known.update(k => [...new Set([...k, ...groups])]),
      error: () => {} // список не загрузился - группы всё равно можно вводить вручную
    });
  }

  get isNew(): boolean {
    return !this.data;
  }

  get valid(): boolean {
    const t = this.editingTeacher;
    if (!t.fio.trim()) {
      return false;
    }
    if (this.isNew && (!t.user.username.trim() || !t.user.password)) {
      return false;
    }
    return true;
  }

  addGroup(): void {
    const group = this.newGroup.trim();
    if (!group) {
      return;
    }
    this.known.update(k => (k.includes(group) ? k : [...k, group]));
    if (!this.selectedGroups.includes(group)) {
      this.selectedGroups = [...this.selectedGroups, group];
    }
    this.newGroup = '';
  }

  save(): void {
    this.editingTeacher.groups = this.selectedGroups;
    this.dialogRef.close(this.editingTeacher);
  }

  onNoClick(): void {
    this.dialogRef.close();
  }
}
