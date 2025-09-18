import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { TitleService } from '../../services/title/title.service';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent implements OnInit {
  @Output() toggleSidebar = new EventEmitter<void>(); // mobile/tablet
  @Output() toggleCollapse = new EventEmitter<void>(); // desktop
  @Input() collapsed!: boolean;
  title = 'TenderBill';

  constructor(private titleService: TitleService) {}
  ngOnInit(): void {
    this.titleService.title$.subscribe((val) => (this.title = val));
  }
}
