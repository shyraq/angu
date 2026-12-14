import {AfterViewInit, Component, inject, OnInit, ViewChild} from '@angular/core';
import {BaseService} from '../../service/base-service';
import {AuthService} from '../../service/auth-service';
import {apiError} from '../../service/api-error';
import {MatDialog} from '@angular/material/dialog';
import {DialogEditWrapper, StudentDialogData} from '../student-editor/dialog-edit-wrapper/dialog-edit-wrapper';
import {Student} from "../../models/student";
import {MatTableDataSource, MatTableModule} from "@angular/material/table";
import {MatPaginator, MatPaginatorModule} from '@angular/material/paginator';
import {MatSort, MatSortModule, Sort} from '@angular/material/sort';
import {LiveAnnouncer} from '@angular/cdk/a11y';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatFabButton} from '@angular/material/button';
import {MatSnackBar} from '@angular/material/snack-bar';

@Component({
  imports: [MatFormFieldModule, MatInputModule, MatTableModule, MatSortModule, MatPaginatorModule, MatFabButton],
  selector: 'app-table-students',
  styleUrl: './table-students.css',
  templateUrl: './pagination-table-student.html',
})
export class TableStudents implements AfterViewInit, OnInit{
  private baseService = inject(BaseService);
  private auth = inject(AuthService);
  private snackBar = inject(MatSnackBar);
  private _liveAnnouncer = inject(LiveAnnouncer);
  public dialog = inject(MatDialog);

  readonly role = this.auth.user()?.role;
  readonly username = this.auth.user()?.username;
  readonly isAdmin = this.role === 'ROLE_ADMIN';

  displayedColumns: string[] = ['id', 'fio', 'group', 'phoneNumber', 'actions'];
  dataSource = new MatTableDataSource<Student>([]);

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  announceSortChange(sortState: Sort) {
    if (sortState.direction) {
      this._liveAnnouncer.announce(`Sorted ${sortState.direction}ending`);
    } else {
      this._liveAnnouncer.announce('Sorting cleared');
    }
  }

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.baseService.getStudents().subscribe({
      next: students => this.dataSource.data = students,
      error: err => this.showError(err)
    });
  }

  canEdit(student: Student): boolean {
    if (this.role === 'ROLE_STUDENT') {
      return student.user?.username === this.username;
    }
    return true;
  }

  addNewStudent(): void {
    const data: StudentDialogData = {student: null, isAdmin: true};
    this.dialog
      .open(DialogEditWrapper, { width: '400px', data })
      .afterClosed()
      .subscribe(result => {
        if (result) {
          this.baseService.addNewStudent(result).subscribe({
            next: () => this.load(),
            error: err => this.showError(err)
          });
        }
      });
  }

  editStudent(student: Student): void {
    const data: StudentDialogData = {student, isAdmin: this.isAdmin};
    this.dialog
      .open(DialogEditWrapper, { width: '400px', data })
      .afterClosed()
      .subscribe(result => {
        if (result) {
          this.baseService.updateStudent(result).subscribe({
            next: () => this.load(),
            error: err => this.showError(err)
          });
        }
      });
  }

  deleteStudent(id: number): void {
    this.baseService.deleteStudent(id).subscribe({
      next: () => this.load(),
      error: err => this.showError(err)
    });
  }

  private showError(err: unknown): void {
    this.snackBar.open(apiError(err), 'OK', {duration: 5000});
  }
}
