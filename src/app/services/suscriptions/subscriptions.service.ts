import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SubscriptionService {
  constructor(private http: HttpClient) {}

  getSubscriptionPlans(): Observable<any> {
    return this.http.get(`/api/public/subscription-plans`);
  }
}
