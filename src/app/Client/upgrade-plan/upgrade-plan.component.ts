import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-upgrade-plan',
  standalone: false,
  templateUrl: './upgrade-plan.component.html',
  styleUrl: './upgrade-plan.component.css',
})
export class UpgradePlanComponent {
  currentPlan: string = 'Free';
  selectedPlan = this.currentPlan;
  tab: string = 'mon';
  visible: boolean = false;

  monthlyPlans: { name: string; price: number; type: string }[] = [
    {
      name: 'Free',
      price: 0,
      type: 'Month',
    },
    {
      name: 'Basic',
      price: 29,
      type: 'Month',
    },
    {
      name: 'Premium',
      price: 99,
      type: 'Month',
    },
  ];
  Yearlyplans: { name: string; price: number; type: string }[] = [
    {
      name: 'Free',
      price: 0,
      type: 'Year',
    },
    {
      name: 'Basic',
      price: 59,
      type: 'Year',
    },
    {
      name: 'Premium',
      price: 159,
      type: 'Year',
    },
  ];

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
  list: string[] = [
    'Unlimited AI learning assistance included.',
    'Real-world projects included.',
    'All courses included.',
    'Skill paths included.',
    'Career paths included.',
    'Interview prep included.',
    'Professional certifications included.',
    'Career services included.',
  ];

  constructor(private router: Router) {}
  handleSelect(plan: string) {
    this.selectedPlan = plan;
  }
  handleChangeTab(name: string) {
    this.tab = name;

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
