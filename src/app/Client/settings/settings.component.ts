import { Component, OnInit } from '@angular/core';
import { TitleService } from '../../services/title/title.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-settings',
  standalone: false,
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.css',
})
export class SettingsComponent implements OnInit {
  constructor(
    private titleService: TitleService,
    private router: RouterModule
  ) {}
  activeTab: string = 'general';

  tabs = [
    {
      route: '/client/settings/subscription',
      label: 'Subscription',
      icon: 'pi pi-home',
    },
    { route: 'account', label: 'Account', icon: 'pi pi-list' },
    {
      route: 'notification-setting',
      label: 'Notification',
      icon: 'pi pi-inbox',
    },
  ];

  ngOnInit(): void {
    this.titleService.setTitle('Account Settings');
  }
}
