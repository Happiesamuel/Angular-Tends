import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth/auth.service';
import { ToastService } from '../../toast.service';
import { Router } from '@angular/router';
import { ResponseService } from '../../services/response/response.service';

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
    private toast: ToastService,
    private router: Router,
    private responseService: ResponseService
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
            this.responseService.saveLoginResponse(res);
            const navigate = res.user.userType === 1 ? '/client' : '/admin';
            this.router.navigate([navigate]);
            this.toast.success('Login Successful', 'Welcome back!');
            console.log(res);
            console.log(this.responseService.getToken()); // if you still want to check
          },
          error: (err) => {
            console.error(' Error:', err);
            this.toast.error(
              'Login Failed',
              err?.error?.message || err.statusText
            );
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
