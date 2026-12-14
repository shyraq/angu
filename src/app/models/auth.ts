export type Role = 'ROLE_STUDENT' | 'ROLE_TEACHER' | 'ROLE_ADMIN';

export interface AuthState {
  token: string;
  role: Role;
  username: string;
}

export interface RegisterData {
  username: string;
  password: string;
  fio: string;
  group: string;
  phoneNumber: string;
}
