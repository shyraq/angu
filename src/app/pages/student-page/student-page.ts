import { Component } from '@angular/core';
import { PageHeader } from '../../components/page-header/page-header';
import { TableStudents } from '../../components/table-students/table-students';

@Component({
  imports: [PageHeader, TableStudents],
  selector: 'app-student-page',
  template: `
    <app-page-header title="Student" />
    <div class="content">
      <app-table-students />
    </div>
  `,
  styles: [`.content { padding: 16px; }`],
})
export class StudentPage {
}
