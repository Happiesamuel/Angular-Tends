import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { User } from '../model/authModel';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  registerUser(data: User): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      Accept: '*/*',
    });
    console.log(data, 'big');
    return this.http.post(`${this.baseUrl}/api/Auth/register`, data, {
      headers,
    });
  }
  loginUser(data: User): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      Accept: '*/*',
    });
    console.log(`${this.baseUrl}/api/Auth/login`, data);
    return this.http.post(`${this.baseUrl}/api/Auth/login`, data, {
      headers,
    });
  }
}
