import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { ResponseService } from '../../services/response/response.service';
import { ToastService } from '../../toast.service';

export const clientGuard: CanActivateFn = (route, state) => {
  const responseService = inject(ResponseService);
  const router = inject(Router);
  const toastr = inject(ToastService);
  const userType = responseService.getUserType();

  if (userType && userType === 1) {
    return true;
  }
  toastr.info('Unauthorized', 'You do not have permission to view this page');
  router.navigate(['/unauthorized']);
  return false;
};
