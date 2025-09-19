import { Component ,HostListener} from '@angular/core';

@Component({
  selector: 'app-nav-bar',
  standalone: false,
  templateUrl: './nav-bar.component.html',
  styleUrl: './nav-bar.component.css',
})
export class NavBarComponent {
  menuOpen = false;
  activeSection: string = 'home'; 

  buttons: { title: string; route: string; slug: string }[] = [
    { title: 'HOME', route: '#home', slug: 'home' },
    // { title: 'ABOUT US', route: '#about', slug: 'about' },
    { title: 'SERVICES', route: '#services', slug: 'services' },
    { title: 'PRICING', route: '#pricing', slug: 'pricing' },
    // { title: 'CONTACT US', route: '#contact', slug: 'contact' },
  ];

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const sections = document.querySelectorAll<HTMLElement>('section');
    let currentSection = '';

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (window.scrollY >= sectionTop - sectionHeight / 3) {
        currentSection = section.getAttribute('id')!;
      }
    });

    if (currentSection) {
      this.activeSection = currentSection;
    }
  }

  scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

}
