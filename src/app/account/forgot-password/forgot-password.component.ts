import { Component } from '@angular/core';
import { AuthService } from '../../services/auth/auth.service';
import { ChangePassword, PasswordReset } from '../../Models/ChangePassword';

@Component({
  selector: 'app-forgot-password',
  standalone: false,
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.css',
})
export class ForgotPasswordComponent {
  constructor(private authService: AuthService) {}

  resetPassword: PasswordReset = {
    email: '',
  };

  successMessage = '';
  errorMessage = '';
  isSubmitting!: boolean;

  onSubmit(form: any) {
    if (form.valid) {
      this.isSubmitting = true;
      this.authService.forgotPassword(this.resetPassword).subscribe({
        next: (res) => {
          this.successMessage =
            'Password reset link has been sent to your email';
          this.errorMessage = '';
          this.isSubmitting = false;
          form.reset();
        },
        error: (err) => {
          this.errorMessage =
            'Failed to send password reset link. Please try again later';
          this.successMessage = '';
          this.isSubmitting = false;
        },
      });
    }
  }
}
