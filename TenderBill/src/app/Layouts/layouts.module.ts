import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MainLayoutComponent } from './main-layout/main-layout.component';
import { AuthLayoutComponent } from './auth-layout/auth-layout.component';
import { MinimalLayoutComponent } from './minimal-layout/minimal-layout.component';



@NgModule({
  declarations: [
    MainLayoutComponent,
    AuthLayoutComponent,
    MinimalLayoutComponent
  ],
  imports: [
    CommonModule
  ]
})
export class LayoutsModule { }
