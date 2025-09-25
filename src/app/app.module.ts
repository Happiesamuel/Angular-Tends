import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { providePrimeNG } from 'primeng/config';
import Lara from '@primeng/themes/lara';

//PrimeNg Modules

import { HomeComponent } from './landing-pages/home/home.component';
import { AboutComponent } from './landing-pages/about/about.component';
import { ContactComponent } from './landing-pages/contact/contact.component';
import { LoginComponent } from './account/login/login.component';
import { SignUpComponent } from './account/sign-up/sign-up.component';
import { ForgotPasswordComponent } from './account/forgot-password/forgot-password.component';
import { VerifyEmailComponent } from './account/verify-email/verify-email.component';
import { NavBarComponent } from './landing-pages/nav-bar/nav-bar.component';
import { SharedModule } from './Shared/shared.module';
import { LayoutsModule } from './Layouts/layouts.module';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './interceptors/auth.interceptor';

import { ConfirmationComponent } from './account/confirmation/confirmation.component';
import { UnauthorizedComponent } from './pages/unauthorized/unauthorized.component';
import { PageNotFoundComponent } from './pages/page-not-found/page-not-found.component';
import { FeatureSharedModule } from './Feature-Shared/feature-shared.module';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    SignUpComponent,
    ForgotPasswordComponent,
    VerifyEmailComponent,
    ConfirmationComponent,
    UnauthorizedComponent,
    PageNotFoundComponent,
  ],
  imports: [BrowserModule, AppRoutingModule, SharedModule, LayoutsModule, NgbModule],
  providers: [
    provideAnimationsAsync(),
    providePrimeNG({
      theme: {
        preset: Lara,
        options: {
          cssLayer: {
            name: 'primeng',
          },
          darkModeSelector: 'none',
        },
      },
    }),
    provideHttpClient(withInterceptors([authInterceptor])),
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
