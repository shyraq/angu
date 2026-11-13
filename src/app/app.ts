import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';
import {StudentEditor} from './components/student-editor/student-editor';
import {TableStudents} from './components/table-students/table-students';

@Component({
  imports: [FormsModule, StudentEditor, TableStudents],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  title = 'gag';
}
