import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Student } from '../models/student';

@Service()
export class BaseService {
  private http = inject(HttpClient);
  private studentsUrl = 'api/students';

  getAllStudents(): Observable<Student[]> {
    return this.http.get<Student[]>(this.studentsUrl);
  }

  addNewStudent(student: Student): Observable<Student> {
    return this.http.post<Student>(this.studentsUrl, student);
  }

  updateStudent(student: Student): Observable<Student>{
    return this.http.put<Student>(`${this.studentsUrl}/${student.id}`,student);
  }

  deleteStudent(id: number): Observable<void>{
    return this.http.delete<void>(`${this.studentsUrl}/${id}`);
  }
}
