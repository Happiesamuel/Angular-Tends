import { Injectable } from '@angular/core';

declare var FlutterwaveCheckout: any;

@Injectable({
  providedIn: 'root',
})
export class FlutterWaveService {
  constructor() {}

  payWithFlutterwave(options: {
    tx_ref?: string;
    amount: number;
    currency?: string;
    payment_options?: string;
    redirect_url?: string;
    meta?: any;
    customer: {
      email: string;
      phonenumber?: string;
      name: string;
    };
    callback: (response: any) => void;
    onClose?: () => void;
  }) {
    FlutterwaveCheckout({
      public_key: 'FLWPUBK_TEST-eff9e48cd56a40dd6a90a6fcccb272f4-X', // replace with your public key
      tx_ref: options.tx_ref || `tx-${Date.now()}`,
      amount: options.amount,
      currency: options.currency || 'NGN',
      payment_options: options.payment_options || 'card, mobilemoney, ussd',
      redirect_url: options.redirect_url,
      meta: options.meta,
      customer: options.customer,
      callback: options.callback,
      onclose: options.onClose || (() => console.log('Payment closed')),
      customizations: {
        title: 'My App Payments',
        description: 'Payment for subscription',
        logo: 'https://yourapp.com/logo.png',
      },
    });
  }
}
