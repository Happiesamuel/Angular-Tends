
import { LoginResponse } from '../Models/LoginResponse';

export function getUserType(): number | null {
  const userData = localStorage.getItem('userData');
  if (!userData) {
    return null; // nothing stored
  }
  const parsedData = JSON.parse(userData) as LoginResponse;
  return parsedData.user?.userType ?? null;
}
