export interface ChangePassword {
  currentPassword: string;
  newPassword: string;
}

export interface PasswordReset {
  email: string;
}
