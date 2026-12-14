import { Component } from '@angular/core';
import { PageHeader } from '../../components/page-header/page-header';
import { TableStudents } from '../../components/table-students/table-students';

@Component({
  imports: [PageHeader, TableStudents],
  selector: 'app-teacher-page',
  template: `
    <app-page-header title="Teacher" />
    <div class="content">
      <app-table-students />
    </div>
  `,
  styles: [`.content { padding: 16px; }`],
})
export class TeacherPage {
}
