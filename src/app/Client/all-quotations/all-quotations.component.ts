import { Component } from '@angular/core';

@Component({
  selector: 'app-all-quotations',
  standalone: false,
  templateUrl: './all-quotations.component.html',
  styleUrl: './all-quotations.component.css'
})
export class AllQuotationsComponent {

  quotation: {
    id: string;
    name: string;
    date: string;
    project: string;
    status: string;
    order: boolean;
  }[] = [
    {
      id: '1234567789',
      name: 'Quotation for extra product on tender',
      date: 'Today',
      project: 'Tender bill project',
      status: 'Pending',
      order: true,
    },
    {
      id: '1234567789',
      name: 'Quotation for extra product on tender',
      date: 'Yesterday',
      project: 'Tender bill project',
      status: 'Answered',
      order: false,
    },
    {
      id: '1234567789',
      name: 'Quotation for extra product on tender',
      date: 'Yesterday',
      project: 'Tender bill project',
      status: 'Failed',
      order: true,
    },
    {
      id: '1234567789',
      name: 'Quotation for extra product on tender',
      date: 'Today',
      project: 'Tender bill project',
      status: 'Pending',
      order: true,
    },
    {
      id: '1234567789',
      name: 'Quotation for extra product on tender',
      date: 'Yesterday',
      project: 'Tender bill project',
      status: 'Answered',
      order: false,
    },
    {
      id: '1234567789',
      name: 'Quotation for extra product on tender',
      date: 'Yesterday',
      project: 'Tender bill project',
      status: 'Failed',
      order: true,
    },
    {
      id: '1234567789',
      name: 'Quotation for extra product on tender',
      date: 'Today',
      project: 'Tender bill project',
      status: 'Pending',
      order: true,
    },
    {
      id: '1234567789',
      name: 'Quotation for extra product on tender',
      date: 'Yesterday',
      project: 'Tender bill project',
      status: 'Answered',
      order: false,
    },
    {
      id: '1234567789',
      name: 'Quotation for extra product on tender',
      date: 'Yesterday',
      project: 'Tender bill project',
      status: 'Failed',
      order: true,
    },
    {
      id: '1234567789',
      name: 'Quotation for extra product on tender',
      date: 'Today',
      project: 'Tender bill project',
      status: 'Pending',
      order: true,
    },
  ];

  items:
    | {
        label: string;
        routerLink: string;
        icon: string;
      }[]
    | undefined;

  ngOnInit() {
    this.items = [
      {
        label: 'Create Quotation',
        icon: 'pi pi-file-plus',
        routerLink: '/client/quotations/create',
      },
      {
        label: 'Upload Quotation',
        icon: 'pi pi-upload',
        routerLink: '/client/quotations/create',
      },
      {
        label: 'Take a Photo',
        icon: 'pi pi-camera',
        routerLink: '/client/quotations/create',
      },
    ];
  }
}
