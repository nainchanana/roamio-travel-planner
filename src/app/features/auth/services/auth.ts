import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/auth';

  constructor(private http: HttpClient) {}

  // REGISTER user
  register(data: any): Observable<any> {
    const body = {
      fullName: data.fullName,
      email: data.email,
      password: data.password,
    };

    return this.http.post(`${this.apiUrl}/register`, body);
  }

  // LOGIN user
  login(data: any): Observable<any> {
    const body = {
      email: data.email,
      password: data.password,
    };

    return this.http.post(`${this.apiUrl}/login`, body);
  }
}
