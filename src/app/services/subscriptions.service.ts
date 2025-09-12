import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class SubscriptionService {
  private baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getSubscriptionPlans(): Observable<any> {
    return this.http.get(`${this.baseUrl}/api/public`);
  }
}
