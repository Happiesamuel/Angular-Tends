import { Component } from '@angular/core';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-user-info',
  standalone: false,
  templateUrl: './user-info.component.html',
  styleUrl: './user-info.component.css',
})
export class UserInfoComponent {
  items: MenuItem[] = [];
  user = { firstName: 'Blessing', lastName: 'Paul' };
  initials: string = '';

  ngOnInit() {
    this.initials = this.getInitials(this.user.firstName, this.user.lastName);

    this.items = [
      {
        label: 'Account',
        icon: 'pi pi-user',
        command: () => this.openAccount(),
      },
      { label: 'Logout', icon: 'pi pi-sign-out', command: () => this.logout() },
    ];
  }

  getInitials(first: string, last: string): string {
    const f = first?.charAt(0).toUpperCase() || '';
    const l = last?.charAt(0).toUpperCase() || '';
    return f + l;
  }

  openAccount() {
    console.log('Go to account page');
  }

  logout() {
    console.log('Perform logout logic');
  }
}
