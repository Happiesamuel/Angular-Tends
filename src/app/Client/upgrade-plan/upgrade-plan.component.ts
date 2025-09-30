import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { SubscriptionService } from '../../services/suscriptions/subscriptions.service';
import SubscriptionPlans from '../../../..';

@Component({
  selector: 'app-upgrade-plan',
  standalone: false,
  templateUrl: './upgrade-plan.component.html',
  styleUrl: './upgrade-plan.component.css',
})
export class UpgradePlanComponent {
  currentPlan: string = 'Basic';
  selectedPlan = this.currentPlan;
  tab: string = 'mon';
  visible: boolean = false;

  subscriptions: SubscriptionPlans[] = [];
  loading: boolean = false;
  list = [] as any;

  monthlyPlans: { name: string; price: number; type: string }[] = [];
  Yearlyplans: { name: string; price: number; type: string }[] = [];
  constructor(
    private subscription: SubscriptionService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loading = true;

    this.subscription.getSubscriptionPlans().subscribe({
      next: (res) => {
        this.subscriptions = res.map((sub: SubscriptionPlans) => ({
          ...sub,
          features: sub.features
            .filter((x) => x.value !== 'false')
            .map((x) => ({
              ...x,
              value: !isNaN(Number(x.value)) ? Number(x.value) : x.value,
            })),
        }));

        this.loading = false;
        this.monthlyPlans = this.subscriptions.map((sub) => {
          return {
            name: sub.name,
            price: sub.price,
            type: 'Month',
          };
        });
        this.Yearlyplans = this.subscriptions.map((sub) => {
          return {
            name: sub.name,
            price: sub.price,
            type: 'Year',
          };
        });
        this.plans = this.monthlyPlans;
        this.list = this.subscriptions.find(
          (sub) => sub.name === this.selectedPlan
        )?.features;
      },

      error: (err) => {
        console.error('Error fetching subscription plans:', err);
      },
    });
  }

  plans = this.monthlyPlans;

  tabs: { name: string; val: string }[] = [
    {
      name: 'Monthly',
      val: 'mon',
    },
    {
      name: 'Annually',
      val: 'ann',
    },
  ];

  handleSelect(plan: string) {
    this.selectedPlan = plan;
    this.list = this.subscriptions.find(
      (sub) => sub.name === this.selectedPlan
    )?.features;
    console.log(this.list);
  }
  handleChangeTab(name: string) {
    this.tab = name;
    console.log(this.plans);
    if (name === 'mon') {
      this.plans = this.monthlyPlans;
    }
    if (name === 'ann') {
      this.plans = this.Yearlyplans;
    }
  }

  navigate(plan: string) {
    this.router.navigate([`/client/settings/subscription/${plan}`]);
  }
}
