import { Component } from '@angular/core';

@Component({
  selector: 'app-billing-history',
  standalone: false,
  templateUrl: './billing-history.component.html',
  styleUrl: './billing-history.component.css',
})
export class BillingHistoryComponent {
  bills: { date: string; status: string; amount: number; name: string }[] = [
    {
      date: 'Feb 26, 2025',
      status: 'Paid',
      amount: 29,
      name: 'Basic plan - Feb 2025',
    },
    {
      date: 'Feb 26, 2025',
      status: 'Pending',
      amount: 29,
      name: 'Basic plan - Feb 2025',
    },
    {
      date: 'Feb 26, 2025',
      status: 'Failed',
      amount: 29,
      name: 'Basic plan - Feb 2025',
    },
    {
      date: 'Feb 26, 2025',
      status: 'Paid',
      amount: 29,
      name: 'Basic plan - Feb 2025',
    },
  ];
}
