import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { ResponseService } from '../services/response/response.service';
import { Router } from '@angular/router';
import { ToastService } from '../toast.service';
import { TokenHelperService } from '../services/token-helper/token-helper.service';
import { catchError, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const responseService = inject(ResponseService);
  const helperService = inject(TokenHelperService);
  const token = responseService.getToken();

  if (token && !helperService.isTokenExpired(token)) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ` + token,
      },
    });
  } else {
    helperService.handleSessionExpired();
  }

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        helperService.handleSessionExpired();
      }
      return throwError(() => error);
    })
  );
};
