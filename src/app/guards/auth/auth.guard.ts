import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { ResponseService } from '../../services/response/response.service';
import { ToastService } from '../../toast.service';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const responseService = inject(ResponseService);
  const toastr = inject(ToastService);

  if (responseService.isLoggedIn()) {
    return true;
  } else {
    // router.navigate(['/account/login']);
    // toastr.error('Sign In Required', 'Please sign in to access this page');
    return false;
  }
};
