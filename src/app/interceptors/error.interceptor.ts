import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      // Check for JWT expiration errors
      if (error.status === 500 || error.status === 401) {
        const errorMessage = error.error?.toString() || error.message || '';
        
        // Check if the error is related to JWT expiration
        if (errorMessage.includes('JWT expired') || 
            errorMessage.includes('token expired') ||
            errorMessage.includes('Token has expired') ||
            error.status === 401) {
          
          console.log('JWT token expired, logging out user');
          authService.logout();
          router.navigate(['/login']);
          return throwError(() => 'Your session has expired. Please login again.');
        }
      }
      
      return throwError(() => error);
    })
  );
};