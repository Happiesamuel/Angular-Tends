import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: false,
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
})
export class ContactComponent {
  contacts: { title: string; icon: string; content: string }[] = [
    {
      title: 'Location',
      content: '16, Gwani Street, Wuse Zone 4 FCT, Abuja',
      icon: 'pi pi-map-marker',
    },
    {
      title: 'Call us',
      content: '+234-80-234-3453',
      icon: 'pi pi-phone',
    },
    {
      title: 'Send us a Mail',
      content: 'info@tenderbill.ng',
      icon: 'pi pi-envelope',
    },
  ];
}
