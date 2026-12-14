import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Student } from '../models/student';
import { Teacher } from '../models/teacher';

@Service()
export class BaseService {
  private http = inject(HttpClient);
  private studentsUrl = '/api/base/students';
  private teachersUrl = '/api/base/teachers';

  getStudents(): Observable<Student[]> {
    return this.http.get<Student[]>(this.studentsUrl);
  }

  addNewStudent(student: Student): Observable<Student> {
    return this.http.post<Student>(this.studentsUrl, student);
  }

  updateStudent(student: Student): Observable<Student> {
    return this.http.put<Student>(this.studentsUrl, student);
  }

  deleteStudent(id: number): Observable<number> {
    return this.http.delete<number>(`${this.studentsUrl}/${id}`);
  }

  getTeachers(): Observable<Teacher[]> {
    return this.http.get<Teacher[]>(this.teachersUrl);
  }

  addNewTeacher(teacher: Teacher): Observable<Teacher> {
    return this.http.post<Teacher>(this.teachersUrl, teacher);
  }

  updateTeacher(teacher: Teacher): Observable<Teacher> {
    return this.http.put<Teacher>(this.teachersUrl, teacher);
  }

  deleteTeacher(id: number): Observable<number> {
    return this.http.delete<number>(`${this.teachersUrl}/${id}`);
  }

  getGroups(): Observable<string[]> {
    return this.http.get<string[]>('/api/base/groups');
  }
}
