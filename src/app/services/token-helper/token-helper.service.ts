import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { ToastService } from '../../toast.service';
import { ResponseService } from '../response/response.service';

@Injectable({
  providedIn: 'root',
})
export class TokenHelperService {
  constructor(
    private router: Router,
    private toastr: ToastService,
    private responseService: ResponseService
  ) {}

  isTokenExpired(token: string): boolean {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const exp = payload.exp;
      const now = Math.floor(Date.now() / 1000);
      return exp < now;
    } catch (e) {
      return true;
    }
  }

  handleSessionExpired() {
    this.responseService.clearUserData();
    this.toastr.info('Session Expired', 'Please log in again to continue');
    this.router.navigate(['/account/login']);
  }
}
