import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Quotation } from '../../model/quotation';

@Injectable({
  providedIn: 'root',
})
export class QuotationService {
  constructor(private http: HttpClient) {}

  createQuotationManually(data: Quotation): Observable<any> {
    return this.http.post(`/api/quotations`, data);
  }
}
