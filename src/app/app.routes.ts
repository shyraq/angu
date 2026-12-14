import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { StudentPage } from './pages/student-page/student-page';
import { TeacherPage } from './pages/teacher-page/teacher-page';
import { AdminPage } from './pages/admin-page/admin-page';
import { roleGuard } from './service/role-guard';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'student', component: StudentPage, canActivate: [roleGuard('ROLE_STUDENT')] },
  { path: 'teacher', component: TeacherPage, canActivate: [roleGuard('ROLE_TEACHER')] },
  { path: 'admin', component: AdminPage, canActivate: [roleGuard('ROLE_ADMIN')] },
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: '**', redirectTo: 'login' },
];
