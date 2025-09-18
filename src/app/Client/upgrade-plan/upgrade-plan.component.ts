import { Component } from '@angular/core';

@Component({
  selector: 'app-upgrade-plan',
  standalone: false,
  templateUrl: './upgrade-plan.component.html',
  styleUrl: './upgrade-plan.component.css',
})
export class UpgradePlanComponent {
  currentPlan: string = 'Free';
  selectedPlan = this.currentPlan;
  plans: { name: string; price: number; type: string }[] = [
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

  handleSelect(plan: string) {
    this.selectedPlan = plan;
  }
}
