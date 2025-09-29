import { Injectable } from '@angular/core';

declare var MonnifySDK: any;

@Injectable({
  providedIn: 'root',
})
export class MonnifyService {
  constructor() {}

  payWithMonnify(options: {
    amount: number;
    currency?: string;
    reference?: string;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    paymentReference?: string;
    metaData?: any;
    callback: (response: any) => void;
    onClose?: () => void;
  }) {
    MonnifySDK.initialize({
      amount: options.amount,
      currency: options.currency || 'NGN',
      reference: options.reference || `ref-${Date.now()}`,
      customerName: options.customerName,
      customerEmail: options.customerEmail,
      customerPhoneNumber: options.customerPhone,
      apiKey: 'MK_TEST_4F0QXDTKN2', // your test API key
      contractCode: '0713847349', // your Monnify contract code
      paymentDescription: 'Payment for subscription',
      metadata: options.metaData,
      onLoadStart: () => console.log('Payment loading...'),
      onLoadComplete: () => console.log('Payment UI loaded'),
      onClose: options.onClose || (() => console.log('Payment closed')),
      onComplete: options.callback,
    });
  }
}
