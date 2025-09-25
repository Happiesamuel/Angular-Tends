import { Injectable } from '@angular/core';
import { LoginResponse } from '../../Models/LoginResponse';

@Injectable({
  providedIn: 'root',
})
export class ResponseService {
  private readonly STORAGE_KEY = 'userData';
  private readonly TOKEN_KEY = 'token';

  constructor() {}

  saveLoginResponse(response: LoginResponse) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(response));
    localStorage.setItem(this.TOKEN_KEY, response.token);
  }

  // Get the full login response
  getLoginResponse(): LoginResponse | null {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? (JSON.parse(data) as LoginResponse) : null;
  }

  // Get user object only
  getUser() {
    return this.getLoginResponse()?.user ?? null;
  }

  // Get token only
  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  // Get userType (number)
  getUserType(): number | null {
    return this.getLoginResponse()?.user?.userType ?? null;
  }

  // Check if logged in
  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  // Clear everything on logout
  clearUserData(): void {
    localStorage.removeItem(this.STORAGE_KEY);
    localStorage.removeItem(this.TOKEN_KEY);
  }
}
