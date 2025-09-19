import { Component } from '@angular/core';

@Component({
  selector: 'app-mobile-sidebar',
  standalone: false,
  templateUrl: './mobile-sidebar.component.html',
  styleUrl: './mobile-sidebar.component.css',
})
export class MobileSidebarComponent {
  menuOpen = false;
  buttons: { title: string; route: string; slug: string }[] = [
    { title: 'HOME', route: '#home', slug: 'home' },
    // { title: 'ABOUT US', route: '#about', slug: 'about' },
    { title: 'SERVICES', route: '#services', slug: 'services' },
      { title: 'PRICING', route: '#pricing', slug: 'pricing' },
    // { title: 'CONTACT US', route: '#contact', slug: 'contact' },
  ];
  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }
}
