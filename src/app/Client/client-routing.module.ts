import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainLayoutComponent } from '../Layouts/main-layout/main-layout.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { SettingsComponent } from './settings/settings.component';
import { SubscriptionComponent } from './subscription/subscription.component';
import { UpgradePlanComponent } from './upgrade-plan/upgrade-plan.component';
import { SubComponent } from './sub/sub.component';
import { AccountComponent } from './account/account.component';
import { ProfileComponent } from './profile/profile.component';
import { QuotationsComponent } from './quotations/quotations.component';
import { PaymentsComponent } from './payments/payments.component';
import { ProjectsComponent } from './projects/projects.component';
import { ConfirmSubscriptionComponent } from './confirm-subscription/confirm-subscription.component';
import { CreateQuotationComponent } from './create-quotation/create-quotation.component';
import { AllQuotationsComponent } from './all-quotations/all-quotations.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { AddProjectComponent } from './add-project/add-project.component';

const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: 'dashboard',
        component: DashboardComponent,
      },
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
      {
        path: 'settings',
        component: SettingsComponent,
        children: [
          {
            path: 'account',
            component: AccountComponent,
          },
          {
            path: 'subscription',
            component: SubscriptionComponent,
            children: [
              { path: '', component: SubComponent },
              { path: 'upgrade-plan', component: UpgradePlanComponent },
              { path: ':id', component: ConfirmSubscriptionComponent },
            ],
          },
          {
            path: 'reset-password',
            component: ResetPasswordComponent,
          },
        ],
      },
      {
        path: 'profile',
        component: ProfileComponent,
      },
      {
        path: 'quotations',
        component: QuotationsComponent,
        children: [
          { path: '', component: AllQuotationsComponent },
          { path: 'create', component: CreateQuotationComponent },
        ],
      },
      {
        path: 'payments',
        component: PaymentsComponent,
      },
      {
        path: 'projects',
        component: ProjectsComponent,
      },
      {
        path: 'add-project',
        component: AddProjectComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ClientRoutingModule {}
