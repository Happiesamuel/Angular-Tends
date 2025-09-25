import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth/auth.service';
import { ToastService } from '../../toast.service';
import { Router } from '@angular/router';
import { GoogleAuthService } from '../../services/auth/google-auth.service';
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

  @ViewChild('googleBtn', { static: true }) googleBtn!: ElementRef;
  constructor(
    private form: FormBuilder,
    private authService: AuthService,
    private toast: ToastService,
    private googleAuth: GoogleAuthService,
    private router: Router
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

  ngAfterViewInit(): void {
    this.googleAuth.init(this.handleCredentialResponse.bind(this));

    this.googleAuth.renderButton(this.googleBtn.nativeElement, {
      theme: 'outline',
      size: 'large',
      text: 'continue_with',
      logo_alignment: 'center',
    });
  }

  handleCredentialResponse(response: any): void {
    const idToken = response.credential;
    console.log('Encoded JWT ID token: ', idToken, response);

    const requestDto: { token: string } = { token: idToken };

    this.authService.loginWithGoogle(requestDto).subscribe({
      next: (res) => {
        console.log(res);
        // const token = res.token;
        // localStorage.setItem('token', JSON.stringify(token));
        // localStorage.setItem('userData', JSON.stringify(res));
        // const navigate = res.user.userType === 1 ? '/client' : '/admin';
        // this.router.navigate([navigate]);
        // this.toast.success('Login Successful', 'Welcome back!');
      },
      error: (err) => {
        console.error(' Error:', err);
        this.toast.error('Login Failed', err?.error?.message || err.statusText);
      },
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
