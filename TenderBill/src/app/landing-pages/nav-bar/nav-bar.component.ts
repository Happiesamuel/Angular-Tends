import { Component } from '@angular/core';

@Component({
  selector: 'app-nav-bar',
  standalone: false,
  templateUrl: './nav-bar.component.html',
  styleUrl: './nav-bar.component.css',
})
export class NavBarComponent {
  visible: boolean = false;
  buttons: { title: string; route: string; slug: string }[] = [
    { title: 'HOME', route: '/', slug: 'home' },
    { title: 'ABOUT US', route: '#about', slug: 'about' },
    { title: 'SERVICES', route: '#services', slug: 'services' },
    { title: 'CONTACT US', route: '#contact', slug: 'contact' },
  ];
}
