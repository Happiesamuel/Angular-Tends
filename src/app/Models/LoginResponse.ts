export interface LoginResponse {
  token: string;
  refreshToken: string;
  expiresAt: string; // or Date if you want to parse it
  user: User;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  fullName: string;
  userType: number;
  permissions: string[];
}
