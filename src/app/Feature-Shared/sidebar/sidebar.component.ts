import { Component, HostListener, Input } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  standalone: false,
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
})
export class SidebarComponent {
  @Input() isSidebarOpen = true;
  @Input() collapsed = false;
  isLargeScreen = window.innerWidth >= 1024; // lg breakpoint

  @HostListener('window:resize')
  onResize() {
    this.isLargeScreen = window.innerWidth >= 1024;
    if (this.isLargeScreen) {
      this.isSidebarOpen = true; // always open on large screen
    }
  }
}
