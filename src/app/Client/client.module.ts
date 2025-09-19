import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ClientRoutingModule } from './client-routing.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { SettingsComponent } from './settings/settings.component';
import { SubscriptionComponent } from './subscription/subscription.component';
import { ProjectsComponent } from './projects/projects.component';
import { QuotationsComponent } from './quotations/quotations.component';
import { SharedModule } from '../Shared/shared.module';
import { UpgradePlanComponent } from './upgrade-plan/upgrade-plan.component';
import { SubComponent } from './sub/sub.component';
import { BillingHistoryComponent } from './billing-history/billing-history.component';
import { AccountComponent } from './account/account.component';

@NgModule({
  declarations: [
    DashboardComponent,
    SettingsComponent,
    SubscriptionComponent,
    ProjectsComponent,
    QuotationsComponent,
    UpgradePlanComponent,
    SubComponent,
    BillingHistoryComponent,
    AccountComponent,
  ],
  imports: [CommonModule, ClientRoutingModule, SharedModule],
})
export class ClientModule {}
