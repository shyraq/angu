import { Component, inject } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButton } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { Student } from '../../../models/student';

export interface StudentDialogData {
  student: Student | null;
  isAdmin: boolean;
}

@Component({
  imports: [
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatDialogClose,
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatButton
  ],
  selector: 'app-dialog-edit-wrapper',
  styleUrl: './dialog-edit-wrapper.css',
  templateUrl: './dialog-edit-wrapper.html',
})
export class DialogEditWrapper {
  private dialogRef = inject(MatDialogRef<DialogEditWrapper>);
  data = inject<StudentDialogData>(MAT_DIALOG_DATA);

  editingStudent: Student = this.data.student
    ? { ...this.data.student, user: { ...this.data.student.user, password: '' } }
    : new Student();

  get isNew(): boolean {
    return !this.data.student;
  }

  get valid(): boolean {
    const s = this.editingStudent;
    if (!s.fio.trim()) {
      return false;
    }
    if (this.data.isAdmin && !s.group.trim()) {
      return false;
    }
    if (this.isNew && (!s.user.username.trim() || !s.user.password)) {
      return false;
    }
    return true;
  }

  onNoClick(): void {
    this.dialogRef.close();
  }
}
