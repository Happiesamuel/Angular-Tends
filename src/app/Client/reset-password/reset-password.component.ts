import { Component } from '@angular/core';

@Component({
  selector: 'app-reset-password',
  standalone: false,
  templateUrl: './reset-password.component.html',
  styleUrl: './reset-password.component.css',
})
export class ResetPasswordComponent {
  showCurrent = false;
  showNew = false;

  currentPassword: string = '';
  newPassword: string = '';
  confirmPassword: string = '';
  passwordMatchError: string = '';

  toggleCurrent() {
    this.showCurrent = !this.showCurrent;
  }

  toggleNew() {
    this.showNew = !this.showNew;
  }

  checkPasswords() {
    if (this.newPassword && this.confirmPassword) {
      this.passwordMatchError =
        this.newPassword === this.confirmPassword
          ? ''
          : 'New password and confirm password do not match';
    } else {
      this.passwordMatchError = '';
    }
  }

  onSubmit() {
    this.checkPasswords();
    if (!this.passwordMatchError) {
      // Handle password reset logic here
      console.log('Password reset successfully!');
    }
  }
}
