import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { SharedModule } from '../Shared/shared.module';
import { ClientsComponent } from './clients/clients.component';
import { QuotationListComponent } from './quotation-list/quotation-list.component';
import { SubscriptionsComponent } from './subscriptions/subscriptions.component';
import { PaymentListComponent } from './payment-list/payment-list.component';
import { SettingsComponent } from './settings/settings.component';
import { AccountComponent } from './account/account.component';

@NgModule({
  declarations: [DashboardComponent, ClientsComponent, QuotationListComponent, SubscriptionsComponent, PaymentListComponent, SettingsComponent, AccountComponent],
  imports: [CommonModule, AdminRoutingModule, SharedModule],
})
export class AdminModule {}
