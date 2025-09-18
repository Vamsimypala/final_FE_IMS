import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn()) {
    return true;
  }

  console.log('Auth guard: User not logged in or token expired, redirecting to login');
  router.navigate(['/login']);
  return false;
};

export const adminGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn() && authService.isAdmin()) {
    return true;
  }

  if (authService.isLoggedIn()) {
    console.log('Admin guard: User logged in but not admin, redirecting to products');
    router.navigate(['/products']);
  } else {
    console.log('Admin guard: User not logged in or token expired, redirecting to login');
    router.navigate(['/login']);
  }
  return false;
};

export const userGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn()) {
    return true;
  }

  console.log('User guard: User not logged in or token expired, redirecting to login');
  router.navigate(['/login']);
  return false;
};