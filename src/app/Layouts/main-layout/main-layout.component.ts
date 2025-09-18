import { Component } from '@angular/core';

@Component({
  selector: 'app-main-layout',
  standalone: false,
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.css',
})
export class MainLayoutComponent {
  sidebarVisible = false; // for mobile/tablet
  collapsed = false; // skinny sidebar (desktop only)

  toggleSidebar() {
    this.sidebarVisible = !this.sidebarVisible;
  }

  toggleCollapse() {

    this.collapsed = !this.collapsed;
  }
}
