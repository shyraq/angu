import { Component, inject } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from '@angular/material/dialog';
import { MatFormField, MatInput } from '@angular/material/input';
import { MatButton } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { Student } from '../../../models/student';

@Component({
  imports: [
    MatFormField,
    FormsModule,
    MatDialogClose,
    MatDialogTitle,
    MatDialogContent,
    MatInput,
    MatDialogActions,
    MatButton
  ],
  selector: 'app-dialog-edit-wrapper',
  styleUrl: './dialog-edit-wrapper.css',
  templateUrl: './dialog-edit-wrapper.html',
})
export class DialogEditWrapper {
  private dialogRef = inject(MatDialogRef<DialogEditWrapper>);
  data = inject<Student | null>(MAT_DIALOG_DATA);

  editingStudent: Student = this.data ? { ...this.data } : new Student();

  onNoClick(): void {
    this.dialogRef.close();
  }
}
