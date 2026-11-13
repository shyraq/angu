import {Component, inject, OnInit} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {Student} from '../../models/student';
import {BaseService} from '../../service/base-service';

@Component({
  imports: [FormsModule],
  selector: 'app-student-editor',
  styleUrl: './student-editor.css',
  templateUrl: './student-editor.html',
})
export class StudentEditor implements OnInit{
  editingStudent: Student;
  private baseService = inject(BaseService);

  constructor() {
    this.editingStudent = new Student();
  }

  addStudent(){
    this.baseService.addNewStudent(this.editingStudent);
    this.editingStudent = new Student();
  }

  ngOnInit(){}
}
