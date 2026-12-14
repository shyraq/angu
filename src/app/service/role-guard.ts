import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Role } from '../models/auth';
import { AuthService } from './auth-service';

export const roleGuard = (role: Role): CanActivateFn => () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const user = auth.user();

  if (!user) {
    return router.createUrlTree(['/login']);
  }
  if (user.role !== role) {
    return router.createUrlTree([auth.homeRoute(user.role)]);
  }
  return true;
};
