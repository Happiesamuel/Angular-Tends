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
import { ProfileComponent } from './profile/profile.component';
import { PaymentsComponent } from './payments/payments.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { ConfirmSubscriptionComponent } from './confirm-subscription/confirm-subscription.component';
import { CreateQuotationComponent } from './create-quotation/create-quotation.component';
import { AllQuotationsComponent } from './all-quotations/all-quotations.component';
import { ProjectGridComponent } from './project-grid/project-grid.component';
import { ProjectListComponent } from './project-list/project-list.component';
import { AddProjectComponent } from './add-project/add-project.component';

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
    ProfileComponent,
    PaymentsComponent,
    ResetPasswordComponent,
    ConfirmSubscriptionComponent,
    CreateQuotationComponent,
    AllQuotationsComponent,
    ProjectGridComponent,
    ProjectListComponent,
    AddProjectComponent,
  ],
  imports: [CommonModule, ClientRoutingModule, SharedModule],
})
export class ClientModule {}
