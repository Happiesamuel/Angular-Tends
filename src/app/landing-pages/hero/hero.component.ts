import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: false,
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css'
})
export class HeroComponent {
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


  images: string[] = [
    '/assets/images/tender_1.svg',
    // '/assets/images/tender_2.svg',
    '/assets/images/tender_3.svg',
    '/assets/images/tender_4.svg',
    // '/assets/images/tender_5.svg',
    '/assets/images/tender_6.svg',
    // '/assets/images/tender_7.svg',
  ];

currentImage = 0;
ngOnInit(){
  setInterval(() => {
    this.currentImage = (this.currentImage + 1) % this.images.length;
  }, 5000);
}

}
