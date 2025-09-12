import { Component } from '@angular/core';
import Pricing from '../../../..';
import { SubscriptionService } from '../../services/subscriptions.service';

@Component({
  selector: 'app-pricing',
  standalone: false,
  templateUrl: './pricing.component.html',
  styleUrl: './pricing.component.css',
})
export class PricingComponent {
  pricing: Pricing[] = [
    {
      plan: 'Basic',
      price: 29,
      icon: 'pi pi-user',
      subs: [
        'Standard processing (24-48h)',
        'Basic supplier information',
        'Email support',
        'PDF export',
        'Mobile app access',
      ],
      for: 'Perfect for small businesses and individual contractors',
      requests: 25,
      requestPrice: 1.16,
      link: '#',
      popular: false,
    },
    {
      plan: 'Premium',
      icon: 'pi pi-users',
      price: 79,
      subs: [
        'Priority processing (4-12h)',
        'Detailed supplier profiles',
        'Market price analysis',
        'Phone & email support',
        'Multiple export formats',
        'API access',
        'Team collaboration tools',
      ],
      for: 'Ideal for growing businesses with regular bidding needs',
      requests: 75,
      requestPrice: 1.05,
      link: '#',
      popular: true,
    },
    {
      plan: 'Gold',
      icon: 'pi pi-verified',
      price: 199,
      subs: [
        'Express processing (1-4h)',
        'Comprehensive supplier data',
        'Advanced market insightst',
        'Dedicated account manager',
        'All export formats',
        'Custom API integration',
        'White-label options',
        'Advanced analytics',
        'Priority support',
      ],
      for: 'Perfect for small businesses and individual contractors',
      requests: 200,
      requestPrice: 0.99,
      link: '#',
      popular: false,
    },
  ];
  constructor(private subscription: SubscriptionService) {}

  ngOnInit() {
    this.subscription.getSubscriptionPlans().subscribe({
      next: (res) => console.log(' Registered:', res),
      error: (err) => console.error(' Error:', err),
    });
    // .add(() => {
    //   this.isSubmitting = false;
    // });
  }
}
