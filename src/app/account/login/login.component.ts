import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../toast.service';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  loginForm: FormGroup;
  isSubmitting: boolean = false;
  showPassword: boolean = false;
  showConfirmPassword: boolean = false;

  constructor(
    private form: FormBuilder,
    private authService: AuthService,
    private toast: ToastService
  ) {
    this.loginForm = this.form.group({
      email: [
        '',
        [
          Validators.required,
          Validators.pattern(
            /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
          ),
        ],
      ],
      password: [null, [Validators.required, Validators.minLength(6)]],
    });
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
    if (this.loginForm.valid) {
      this.isSubmitting = true;

      this.authService
        .loginUser(this.loginForm.value)
        .subscribe({
          next: (res) => {
            console.log(' Registered:', res);
            this.toast.success('Login Successful', 'Welcome back!');
          },
          error: (err) => {
            console.error(' Error:', err);
            this.toast.error('Login Failed', err.message);
          },
        })
        .add(() => {
          this.isSubmitting = false;
        });
    } else {
      this.loginForm.markAllAsTouched();
      this.focusFirstInvalidField();
      return;
    }
  }

  handleShowPassword(event: Event) {
    event.preventDefault();
    this.showPassword = !this.showPassword;
  }

  get email() {
    return this.loginForm.get('email');
  }
  get password() {
    return this.loginForm.get('password');
  }
}
