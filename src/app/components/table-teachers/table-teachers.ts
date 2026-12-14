import { AfterViewInit, Component, inject, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatFabButton } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';
import { BaseService } from '../../service/base-service';
import { apiError } from '../../service/api-error';
import { Teacher } from '../../models/teacher';
import { DialogTeacher } from './dialog-teacher';

@Component({
  imports: [MatTableModule, MatSortModule, MatPaginatorModule, MatFabButton],
  selector: 'app-table-teachers',
  styleUrl: './table-teachers.css',
  templateUrl: './table-teachers.html',
})
export class TableTeachers implements OnInit, AfterViewInit {
  private baseService = inject(BaseService);
  private snackBar = inject(MatSnackBar);
  private dialog = inject(MatDialog);

  displayedColumns: string[] = ['id', 'fio', 'username', 'groups', 'actions'];
  dataSource = new MatTableDataSource<Teacher>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.baseService.getTeachers().subscribe({
      next: teachers => this.dataSource.data = teachers,
      error: err => this.showError(err)
    });
  }

  addNewTeacher(): void {
    this.dialog
      .open(DialogTeacher, { width: '400px', data: null })
      .afterClosed()
      .subscribe(result => {
        if (result) {
          this.baseService.addNewTeacher(result).subscribe({
            next: () => this.load(),
            error: err => this.showError(err)
          });
        }
      });
  }

  editTeacher(teacher: Teacher): void {
    this.dialog
      .open(DialogTeacher, { width: '400px', data: teacher })
      .afterClosed()
      .subscribe(result => {
        if (result) {
          this.baseService.updateTeacher(result).subscribe({
            next: () => this.load(),
            error: err => this.showError(err)
          });
        }
      });
  }

  deleteTeacher(id: number): void {
    this.baseService.deleteTeacher(id).subscribe({
      next: () => this.load(),
      error: err => this.showError(err)
    });
  }

  private showError(err: unknown): void {
    this.snackBar.open(apiError(err), 'OK', { duration: 5000 });
  }
}
