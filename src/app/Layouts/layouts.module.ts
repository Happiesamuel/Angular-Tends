import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MainLayoutComponent } from './main-layout/main-layout.component';
import { AuthLayoutComponent } from './auth-layout/auth-layout.component';
import { MinimalLayoutComponent } from './minimal-layout/minimal-layout.component';
import { RouterModule } from '@angular/router';
import { AuthHeaderComponent } from './auth-header/auth-header.component';
import { FeatureSharedModule } from '../Feature-Shared/feature-shared.module';
import { SharedModule } from '../Shared/shared.module';

@NgModule({
  declarations: [
    MainLayoutComponent,
    AuthLayoutComponent,
    MinimalLayoutComponent,
    AuthHeaderComponent,
  ],
  imports: [CommonModule, RouterModule, FeatureSharedModule, SharedModule ],
  exports: [MainLayoutComponent, AuthLayoutComponent, MinimalLayoutComponent],
})
export class LayoutsModule {}
