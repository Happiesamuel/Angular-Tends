import { Component } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { ResponseService } from '../../services/response/response.service';
import { User } from '../../Models/LoginResponse'; // ✅ correct import
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-info',
  standalone: false,
  templateUrl: './user-info.component.html',
  styleUrl: './user-info.component.css',
})
export class UserInfoComponent {
  items: MenuItem[] = [];
  user: User | null = null;
  initials: string = '';

  constructor(
    private responseService: ResponseService,
    private router: Router
  ) {}

  ngOnInit() {
    this.user = this.responseService.getUser();

    if (this.user) {
      this.initials = this.getInitials(this.user.firstName, this.user.lastName);
    }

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
    return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase();
  }

  openAccount() {
    console.log('Go to account page');
  }

  logout() {
    this.responseService.clearUserData();
    this.router.navigate(['/account/login']);
  }
}
