import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainLayoutComponent } from '../Layouts/main-layout/main-layout.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { SettingsComponent } from './settings/settings.component';
import { SubscriptionComponent } from './subscription/subscription.component';
import { UpgradePlanComponent } from './upgrade-plan/upgrade-plan.component';
import { SubComponent } from './sub/sub.component';
import { AccountComponent } from './account/account.component';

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
            ],
          },
        ],
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ClientRoutingModule {}
