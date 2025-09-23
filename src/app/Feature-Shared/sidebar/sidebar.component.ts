import { Component, HostListener, Input, OnInit } from '@angular/core';
import { getUserType } from '../../helpers/auth.util.';

@Component({
  selector: 'app-sidebar',
  standalone: false,
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
})
export class SidebarComponent implements OnInit {
  @Input() isSidebarOpen = true;
  @Input() collapsed = false;
  isLargeScreen = window.innerWidth >= 1024; // lg breakpoint
  sidebarLinks: { label: string; path: string; icon: string }[] = [];
  userType: number | null = null;

  ngOnInit(): void {
    this.userType = getUserType();
    this.setSidebarLinks();
  }

  @HostListener('window:resize')
  onResize() {
    this.isLargeScreen = window.innerWidth >= 1024;
    if (this.isLargeScreen) {
      this.isSidebarOpen = true; // always open on large screen
    }
  }

  trackByLink(index: number, link: any): any {
    return link.path;
  }

  setSidebarLinks() {
    if (this.userType === 1) {
      this.sidebarLinks = [
        {
          label: 'Dashboard',
          path: '/client/dashboard',
          icon: 'pi-objects-column',
        },
        {
          label: 'Quotations',
          path: '/client/quotations',
          icon: 'pi-book',
        },
        {
          label: 'Projects',
          path: '/client/projects',
          icon: 'pi-folder',
        },
        {
          label: 'Payments',
          path: '/client/payments',
          icon: 'pi-wallet',
        },
        {
          label: 'Profile',
          path: '/client/profile',
          icon: 'pi-user',
        },
        {
          label: 'Settings',
          path: '/client/settings/account',
          icon: 'pi-cog',
        },
      ];
    } else if (this.userType === 2) {
      this.sidebarLinks = [
        {
          label: 'Dashboard',
          path: '/admin/dashboard',
          icon: 'pi-objects-column',
        },
        {
          label: 'Clients',
          path: '/admin/clients',
          icon: 'pi-users',
        },
        {
          label: 'Quotations',
          path: '/admin/quotations',
          icon: 'pi-server',
        },
        {
          label: 'Subscriptions',
          path: '/admin/subscriptions',
          icon: 'pi-bookmark',
        },
        {
          label: 'Payments',
          path: '/admin/payments',
          icon: 'pi-wallet',
        },
        {
          label: 'Settings',
          path: '/admin/settings/account',
          icon: 'pi-cog',
        },
      ];
    } else {
      this.sidebarLinks = [
        {
          label: 'NaN',
          path: '/not-found',
          icon: 'pi-lock',
        },
      ];
    }
  }
}
