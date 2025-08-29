import { Component } from '@angular/core';

@Component({
  selector: 'app-hero-section',
  standalone: false,
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.css',
})
export class HeroSectionComponent {
  boxes: { title: string; icon: string; content: string; id: number }[] = [
    {
      icon: 'pi pi-qrcode',
      title: 'Scan Documents',
      content: 'Quick scanning technology',
      id: 1,
    },
    {
      icon: 'pi pi-file-pdf',
      title: 'Type & Upload',
      content: 'PDF, Word and manual entry',
      id: 2,
    },
    {
      icon: 'pi pi-calculator',
      title: 'Smart Pricing',
      content: 'Flexible per-line billing',
      id: 3,
    },
    {
      icon: 'pi pi-upload',
      title: 'Instant Submission',
      content: 'Fast bidding process',
      id: 4,
    },
  ];
}
