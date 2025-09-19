import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-confirm-subscription',
  standalone: false,
  templateUrl: './confirm-subscription.component.html',
  styleUrl: './confirm-subscription.component.css',
})
export class ConfirmSubscriptionComponent {
  plan: string = '';
  type: string = '';
  selected: string = '';


  paymentMethods: { name: string }[] = [
    {
      name: 'Stripe',
    },
    {
      name: 'Paystack',
    },
  ];

  constructor(private route: ActivatedRoute) {
    this.route.params.subscribe((x) => {
      const [a, b] = x['id'].split('-');
      this.plan = a;
      this.type = b === 'mon' ? 'Month' : 'Annual';
    });
  }
  handleClick(method: string) {
    this.selected = method;
  }
  methodChoosen() {
    return !this.selected
      ? `Chose your method of payment.`
      : `You have chosen ${this.selected} as your method of payment.`;
  }
}
