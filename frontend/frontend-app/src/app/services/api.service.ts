import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) { }

  submitContact(contactData: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/contacts`, contactData);
  }

  getFaqs(): Observable<any[]> {
  return this.http.get<any[]>('http://localhost:3000/api/faqs');
  }
  

}

