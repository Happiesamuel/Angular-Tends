import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../../model/authModel';
import environment from '../../../environments/environment';
import { ResponseService } from '../response/response.service';
import { ChangePassword, PasswordReset } from '../../Models/ChangePassword';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private baseUrl = environment.apiUrl;

  constructor(
    private http: HttpClient,
    private responseService: ResponseService
  ) {}

  registerUser(data: User): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      Accept: '*/*',
    });
    return this.http.post('/api/Auth/register', data, {
      headers,
    });
  }
  loginUser(data: User): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      Accept: '*/*',
    });

    return this.http.post('/api/Auth/login', data, {
      headers,
    });
  }
  loginWithGoogle(data:{token:string}): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      Accept: 'text/plain',
    });

    return this.http.post('/api/Auth/google-login', data, {
      headers,
    });
  }

  resendConfirmationEmail() {}

  forgotPassword(data: PasswordReset): Observable<any> {
    return this.http.post('/api/Auth/password-reset-request', data);
  }

  changePassword(data: ChangePassword) {
    return this.http.post('/api/Auth/change-password', data);
  }

  LogOut() {
    return this.http.post('/api/Auth/logout', {});
  }
}
