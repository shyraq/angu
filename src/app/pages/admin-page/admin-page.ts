import { Component } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { PageHeader } from '../../components/page-header/page-header';
import { TableStudents } from '../../components/table-students/table-students';
import { TableTeachers } from '../../components/table-teachers/table-teachers';

@Component({
  imports: [MatTabsModule, PageHeader, TableStudents, TableTeachers],
  selector: 'app-admin-page',
  template: `
    <app-page-header title="Administrator" />
    <mat-tab-group>
      <mat-tab label="Students">
        <ng-template matTabContent>
          <div class="content"><app-table-students /></div>
        </ng-template>
      </mat-tab>
      <mat-tab label="Teachers">
        <ng-template matTabContent>
          <div class="content"><app-table-teachers /></div>
        </ng-template>
      </mat-tab>
    </mat-tab-group>
  `,
  styles: [`.content { padding: 16px; }`],
})
export class AdminPage {
}
