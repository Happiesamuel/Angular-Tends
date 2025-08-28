import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { providePrimeNG } from 'primeng/config';
import  Lara from '@primeng/themes/lara'

//PrimeNg Modules
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import {AccordionModule} from 'primeng/accordion';
import { HomeComponent } from './landing-pages/home/home.component';
import { AboutComponent } from './landing-pages/about/about.component';
import { ContactComponent } from './landing-pages/contact/contact.component';
import { LoginComponent } from './account/login/login.component';
import { SignUpComponent } from './account/sign-up/sign-up.component';
import { ForgotPasswordComponent } from './account/forgot-password/forgot-password.component';
import { VerifyEmailComponent } from './account/verify-email/verify-email.component';
import { NavBarComponent } from './landing-pages/nav-bar/nav-bar.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    AboutComponent,
    ContactComponent,
    LoginComponent,
    SignUpComponent,
    ForgotPasswordComponent,
    VerifyEmailComponent,
    NavBarComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ButtonModule,
    CardModule,
    AccordionModule
  ],
  providers: [
    provideAnimationsAsync(),
    providePrimeNG({
      theme: {
        preset: Lara,
        options: {
          cssLayer: {
            name: 'primeng'
          },
          darkModeSelector: 'none',

        }
      }
    })
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
