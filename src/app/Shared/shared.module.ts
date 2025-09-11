import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FooterComponent } from './footer/footer.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DrawerModule } from 'primeng/drawer';
import { AnimateOnScrollModule } from 'primeng/animateonscroll'; 
import {NgxTypedJsModule} from 'ngx-typed-js';
@NgModule({
  declarations: [FooterComponent],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    ButtonModule,
    DrawerModule,
    AnimateOnScrollModule,
    NgxTypedJsModule
  ],
  exports: [
    FooterComponent,
    FormsModule,
    ReactiveFormsModule,
    ButtonModule,
    DrawerModule,
    AnimateOnScrollModule,
    NgxTypedJsModule
  ],
})
export class SharedModule {}
