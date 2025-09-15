import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth/auth.service';
import { ToastService } from '../../toast.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sign-up',
  standalone: false,
  templateUrl: './sign-up.component.html',
  styleUrl: './sign-up.component.css',
})
export class SignUpComponent {
  signUpForm: FormGroup;
  isSubmitting: boolean = false;
  showPassword: boolean = false;
  showConfirmPassword: boolean = false;

  constructor(
    private form: FormBuilder,
    private authService: AuthService,
    private toast: ToastService,
    private router: Router
  ) {
    this.signUpForm = this.form.group(
      {
        firstName: ['', [Validators.required, Validators.minLength(4)]],
        lastName: ['', [Validators.required, Validators.minLength(4)]],
        email: [
          '',
          [
            Validators.required,
            Validators.pattern(
              /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
            ),
          ],
        ],
        password: [
          null,
          [
            Validators.required,
            Validators.minLength(6),
            Validators.pattern(/^(?=.*[A-Z])(?=.*[^a-zA-Z0-9]).+$/),
          ],
        ],

        confirmPassword: [null, [Validators.required, Validators.minLength(6)]],
      },
      { validators: this.confirmationPasswordValidator }
    );
  }

  confirmationPasswordValidator(formGroup: FormGroup) {
    const password = formGroup.get('password');
    const confirmPassword = formGroup.get('confirmPassword');

    if (!password || !confirmPassword) return null;

    if (password.value !== confirmPassword.value) {
      confirmPassword.setErrors({
        ...confirmPassword.errors,
        mismatch: true,
      });
    } else {
      if (confirmPassword.hasError('mismatch')) {
        const { mismatch, ...rest } = confirmPassword.errors || {};
        confirmPassword.setErrors(Object.keys(rest).length ? rest : null);
      }
    }

    return null;
  }
  focusFirstInvalidField() {
    const invalidFocus: HTMLElement = document.querySelector(
      'form .ng-invalid'
    ) as HTMLElement;

    if (invalidFocus) {
      invalidFocus.focus();
      invalidFocus.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }

  onSubmit() {
    if (this.signUpForm.valid) {
      this.isSubmitting = true;
      const { confirmPassword, ...rest } = this.signUpForm.value;
      const data = { ...rest, userType: 1 };
      this.authService
        .registerUser(data)
        .subscribe({
          next: (res) => {
            console.log(' Registered:', res);
            this.router.navigate(['/account/confirmation']);
            this.toast.success(
              'Sign up Successful',
              'Check your email for confirmaation link'
            );
          },
          error: (err) => {
            console.error(' Error:', err);
            this.toast.error(
              'Sign up Failed',
              err?.error?.message || 'Failed to sign up'
            );
          },
        })
        .add(() => {
          this.isSubmitting = false;
        });
    } else {
      this.signUpForm.markAllAsTouched();
      this.focusFirstInvalidField();
      return;
    }
  }

  handleShowPassword(event: Event) {
    event.preventDefault();
    this.showPassword = !this.showPassword;
  }
  handleShowConfirmPassword(event: Event) {
    event.preventDefault();
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  get firstName() {
    return this.signUpForm.get('firstName');
  }
  get lastName() {
    return this.signUpForm.get('lastName');
  }
  get email() {
    return this.signUpForm.get('email');
  }
  get password() {
    return this.signUpForm.get('password');
  }
  get confirmPassword() {
    return this.signUpForm.get('confirmPassword');
  }
}
