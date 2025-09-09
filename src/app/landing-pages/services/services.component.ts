import { Component } from '@angular/core';

@Component({
  selector: 'app-services',
  standalone: false,
  templateUrl: './services.component.html',
  styleUrl: './services.component.css',
})
export class ServicesComponent {
  services: { title: string; content: string; icon: string }[] = [
    {
      title: 'Quotation Management',
      content:
        'Instantly request and receive competitive quotes from trusted suppliers.',
      icon: 'pi pi-book',
    },
    {
      title: 'Tender Posting',
      content:
        'Publish tenders with ease and connect with qualified contractors quickly.',
      icon: 'pi pi-warehouse',
    },
    {
      title: 'Supplier Directory',
      content:
        'Access a verified database of supplier details including names, phone numbers, and addresses.',
      icon: 'pi pi-receipt',
    },
    {
      title: 'Purchasing Assistance',
      content:
        ' Get expert support to source and purchase the right supplies on request.',
      icon: 'pi pi-money-bill',
    },
    {
      title: 'Communication Hub',
      content:
        'Stay connected with in-app chat, inbox messaging, and timely email updates.',
      icon: 'pi pi-comments',
    },
    {
      title: 'Reliable Support',
      content:
        'Count on our dedicated team for guidance and assistance whenever you need it.',
      icon: 'pi pi-globe',
    },
  ];
}
