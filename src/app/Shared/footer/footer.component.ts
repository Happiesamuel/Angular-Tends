import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: false,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
})
export class FooterComponent {
  buttons: { title: string; route: string; slug: string }[] = [
    { title: 'HOME', route: '#home', slug: 'home' },
    { title: 'ABOUT US', route: '#about', slug: 'about' },
    { title: 'SERVICES', route: '#services', slug: 'services' },
    { title: 'PRICING', route: '#pricing', slug: 'pricing' },
    { title: 'CONTACT US', route: '#contact', slug: 'contact' },
  ];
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
  links: { name: string; src: string; link: string }[] = [
    {
      name: 'playstore',
      src: 'assets/images/play.png',
      link: '',
    },
    {
      name: 'appstore',
      src: 'assets/images/apple.png',
      link: '',
    },
  ];
}
