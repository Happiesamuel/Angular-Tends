import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-notification',
  standalone: false,
  templateUrl: './notification.component.html',
  styleUrl: './notification.component.css',
})
export class NotificationComponent {
  @Input() count: number = 0;

  get displayCount(): string {
    return this.count > 99 ? '99+' : this.count.toString();
  }
}
