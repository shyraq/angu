import {Component, computed, inject, OnInit, signal} from '@angular/core';
import {BaseService} from '../../service/base-service';
import {MatDialog} from '@angular/material/dialog';
import {DialogEditWrapper} from '../student-editor/dialog-edit-wrapper/dialog-edit-wrapper';
import { Student } from "../../models/student";

@Component({
  imports: [],
  selector: 'app-table-students',
  styleUrl: './table-students.css',
  templateUrl: './table-students.html',
})
export class TableStudents implements OnInit{
  private baseService = inject(BaseService);
  students = signal<Student[]>([]);

  constructor(public dialog: MatDialog) {}

  ngOnInit(): void {
    this.baseService.getAllStudents().subscribe(data => this.students.set(data));
  }

  addNewStudent(): void {
    this.dialog
      .open(DialogEditWrapper, { width: '400px', data: null })
      .afterClosed()
      .subscribe(result => {
        if (result) {
          this.baseService.addNewStudent(result).subscribe(created => {
            this.students.update(list => [...list, created]);
          });
        }
      });
  }

  editStudent(student: Student): void {
    this.dialog
      .open(DialogEditWrapper, { width: '400px', data: student })
      .afterClosed()
      .subscribe(result => {
        if (result) {
          this.baseService.updateStudent(result).subscribe(() => {
            this.students.update(list =>
              list.map(s => (s.id === result.id ? result : s))
            );
          });
        }
      });
  }

  deleteStudent(id: number): void {
    this.baseService.deleteStudent(id).subscribe(() => {
      this.students.update(list => list.filter(s => s.id !== id));
    });
  }
}
