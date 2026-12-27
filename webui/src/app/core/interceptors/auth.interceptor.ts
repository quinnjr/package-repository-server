/**
 * Authentication HTTP Interceptor
 *
 * Automatically adds the JWT token or API key to outgoing HTTP requests
 */

import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.getToken();

  // Don't add token to auth endpoints (they don't need it)
  if (req.url.includes('/auth/')) {
    return next(req);
  }

  // Add Authorization header if token exists
  if (token) {
    const cloned = req.clone({
      headers: req.headers.set('Authorization', `Bearer ${token}`),
    });
    return next(cloned);
  }

  // Otherwise use the API key entered in the navbar
  const apiKey = authService.getApiKey();
  if (apiKey) {
    return next(req.clone({ headers: req.headers.set('X-API-Key', apiKey) }));
  }

  return next(req);
};
