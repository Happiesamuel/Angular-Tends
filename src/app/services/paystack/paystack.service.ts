import { Injectable } from '@angular/core';
import { ToastService } from '../../toast.service';

declare var PaystackPop: any;

@Injectable({
  providedIn: 'root',
})
export class PaystackService {
  constructor(private toastr: ToastService) {}

  payWithPaystack(options: {
    email: string;
    amount: number;
    ref?: string;
    metadata?: any;
    callback: (response: any) => void;
    onClose?: () => void;
  }) {
    const paystack = new PaystackPop();

    paystack.newTransaction({
      key: 'pk_test_4ea603611ecbde8bb847bda1b4ffb5d76b1a31b6', // your public key
      email: options.email,
      amount: options.amount,
      ref: options.ref || `ref-${Date.now()}`,
      metadata: options.metadata,
      callback: options.callback,
      onClose: options.onClose || (() => console.log('Payment closed')),
    });
  }
}
