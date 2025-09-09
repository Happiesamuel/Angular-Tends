import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { ContactComponent } from './contact/contact.component';
import { NavBarComponent } from './nav-bar/nav-bar.component';
import { SharedModule } from '../Shared/shared.module';
import { LandingPagesRoutingModule } from './landing-pages-routing.module';
import { MobileSidebarComponent } from './mobile-sidebar/mobile-sidebar.component';
import { HeroSectionComponent } from './hero-section/hero-section.component';
import { PricingComponent } from './pricing/pricing.component';
import { ServicesComponent } from './services/services.component';
import { FaqComponent } from './faq/faq.component';
import { CtaComponent } from './cta/cta.component';
import { HeroComponent } from './hero/hero.component';
@NgModule({
  declarations: [
    HomeComponent,
    AboutComponent,
    ContactComponent,
    NavBarComponent,
    MobileSidebarComponent,
    HeroSectionComponent,
    PricingComponent,
    ServicesComponent,
    FaqComponent,
    CtaComponent,
    HeroComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    LandingPagesRoutingModule,
  ],
})
export class LandingPagesModule {}
