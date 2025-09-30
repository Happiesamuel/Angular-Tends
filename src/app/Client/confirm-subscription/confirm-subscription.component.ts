import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PaystackService } from '../../services/paystack/paystack.service';
import { MonnifyService } from '../../services/monnify/monnify.service';
import { FlutterWaveService } from '../../services/flutter-wave/flutter-wave.service';
import { SubscriptionService } from '../../services/suscriptions/subscriptions.service';
import SubscriptionPlans from '../../../..';

@Component({
  selector: 'app-confirm-subscription',
  standalone: false,
  templateUrl: './confirm-subscription.component.html',
  styleUrl: './confirm-subscription.component.css',
})
export class ConfirmSubscriptionComponent {
  constructor(
    private route: ActivatedRoute,
    private paystackService: PaystackService,
    private monnifyService: MonnifyService,
    private flutterService: FlutterWaveService,
    private subscription: SubscriptionService
  ) {
    this.route.params.subscribe((x) => {
      const [a, b] = x['id'].split('-');
      this.plan = a;
      this.type = b === 'mon' ? 'Month' : 'Annual';
    });

    this.subscription.getSubscriptionPlans().subscribe({
      next: (res) => {
        const plan = res.find((x: SubscriptionPlans) => x.name === this.plan);
        this.price = plan.price;
      },
    });
  }

  plan: string = '';
  type: string = '';
  selected: string = '';
  price: number | null = null;

  paymentMethods: { name: string; icon: string }[] = [
    {
      name: 'Monnify',
      icon: '/assets/images/monnify.svg',
    },
    {
      name: 'Paystack',
      icon: '/assets/images/paystack.svg',
    },
    {
      name: 'Flutterwave',
      icon: '/assets/images/flutterwave.svg',
    },
  ];

  flutterwavePayment() {
    this.flutterService.payWithFlutterwave({
      amount: 5000,
      currency: 'NGN',
      customer: {
        email: 'customer@example.com',
        name: 'Jane Doe',
        phonenumber: '08012345678',
      },
      meta: {
        subscription: 'Premium Plan',
      },
      callback: (response) => {
        console.log('✅ Payment successful', response);
        // TODO: send tx_ref to backend for verification
      },
      onClose: () => {
        console.log('❌ Payment closed');
      },
    });
  }

  monnifyPayment() {
    this.monnifyService.payWithMonnify({
      amount: 5000,
      customerName: 'John Doe',
      customerEmail: 'john@example.com',
      customerPhone: '08012345678',
      metaData: {
        customField: 'Extra info here',
      },
      callback: (response) => {
        console.log('✅ Payment completed', response);
        // TODO: Verify transaction on backend
      },
      onClose: () => {
        console.log('❌ Payment closed by user');
      },
    });
  }

  paystackPayment() {
    this.paystackService.payWithPaystack({
      email: 'onublessingpaul@gmail.com',
      amount: 50000 * 100,
      metadata: {
        custom_fields: [
          {
            display_name: 'Subscription Type',
            variable_name: 'subscription_type',
            value: 'Premium',
          },
        ],
      },
      callback: (response) => {
        console.log('Payment Test Successful');

        //TODO: Call Backend to verify service
      },
      onClose: () => {
        console.log('Payment Closed By User');
      },
    });
  }

  handleClick(method: string) {
    this.selected = method;
  }

  handlePayment(select: string) {
    if (select === 'Monnify') {
      return this.monnifyPayment();
    } else if (select === 'Paystack') {
      return this.paystackPayment();
    } else if (select === 'Flutterwave') {
      return this.flutterwavePayment();
    }
  }
  methodChoosen() {
    return !this.selected
      ? `Chose your method of payment.`
      : `You have chosen ${this.selected} as your method of payment.`;
  }
}
