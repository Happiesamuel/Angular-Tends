import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from './sidebar/sidebar.component';
import { HeaderComponent } from './header/header.component';
import { SharedModule } from '../Shared/shared.module';
import { NotificationComponent } from './notification/notification.component';
import { UserInfoComponent } from './user-info/user-info.component';
import { UserMobileSidebarComponent } from './user-mobile-sidebar/user-mobile-sidebar.component';
import { AdminRoutingModule } from '../Admin/admin-routing.module';
import { LoadingButtonComponent } from './loading-button/loading-button.component';

@NgModule({
  declarations: [
    SidebarComponent,
    HeaderComponent,
    NotificationComponent,
    UserInfoComponent,
    UserMobileSidebarComponent,
    LoadingButtonComponent,
  ],
  imports: [CommonModule, SharedModule, AdminRoutingModule],
  exports: [
    SidebarComponent,
    HeaderComponent,
    UserMobileSidebarComponent,
    LoadingButtonComponent,
  ],
})
export class FeatureSharedModule {}
