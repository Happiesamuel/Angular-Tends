import { Component } from '@angular/core';

@Component({
  selector: 'app-user-mobile-sidebar',
  standalone: false,
  templateUrl: './user-mobile-sidebar.component.html',
  styleUrl: './user-mobile-sidebar.component.css',
})
export class UserMobileSidebarComponent {
  menuOpen = false;
  buttons: { title: string; route: string; slug: string }[] = [
    { title: 'HOME', route: '#home', slug: 'home' },
    { title: 'ABOUT US', route: '#about', slug: 'about' },
    { title: 'SERVICES', route: '#services', slug: 'services' },
    { title: 'PRICING', route: '#pricing', slug: 'pricing' },
    { title: 'CONTACT US', route: '#contact', slug: 'contact' },
  ];
  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }
}
