import { Component } from '@angular/core';
import { SubscriptionService } from '../../services/suscriptions/subscriptions.service';
import SubscriptionPlans from '../../../..';

@Component({
  selector: 'app-pricing',
  standalone: false,
  templateUrl: './pricing.component.html',
  styleUrl: './pricing.component.css',
})
export class PricingComponent {
  subscriptions: SubscriptionPlans[] = [];
  loading: boolean = false;
  arr = Array.from({ length: 3 });

  constructor(private subscription: SubscriptionService) {}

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
      },
      error: (err) => {
        console.error('Error fetching subscription plans:', err);
      },
    });
  }

  splitText(text: string) {
    return text.replace(/([a-z])([A-Z])/g, '$1 $2');
  }
}
