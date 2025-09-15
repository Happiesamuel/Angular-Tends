import { Component } from '@angular/core';

@Component({
  selector: 'app-confirmation',
  standalone: false,
  templateUrl: './confirmation.component.html',
  styleUrl: './confirmation.component.css',
})
export class ConfirmationComponent {
  isResending = false;
  isDisabled = false;
  countdown = 0;
  timer: any;

  resendEmail() {
    this.countDown();
    this.isResending = false;
  }

  private countDown() {
    this.isDisabled = true;
    this.countdown = 60;

    this.timer = setInterval(() => {
      this.countdown--;
      if (this.countdown <= 0) {
        clearInterval(this.timer);
        this.isDisabled = false;
      }
    }, 1000);
  }
}
