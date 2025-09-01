import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: false,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
})
export class FooterComponent {
  date: Date = new Date();
  socials: { icon: string; link: string }[] = [
    {
      icon: 'pi pi-facebook',
      link: '#',
    },
    {
      icon: 'pi pi-instagram',
      link: '#',
    },
    {
      icon: 'pi pi-twitter',
      link: '#',
    },
    {
      icon: 'pi pi-linkedin',
      link: '#',
    },
  ];
}
