import { Injectable } from '@angular/core';

declare const google: any;

@Injectable({
  providedIn: 'root',
})
export class GoogleAuthService {
  private initialized = false;

  init(callback: (res: any) => void) {
    if (this.initialized) return; // prevent re-init
    this.initialized = true;

    google.accounts.id.initialize({
      client_id:
        '202746083523-alhm4arep02po8fgkcqefn0f1b1iatqj.apps.googleusercontent.com',
      callback,
      auto_select: false,
      cancel_on_tap_outside: true,
    });
  }

  renderButton(element: HTMLElement, options: any) {
    google.accounts.id.renderButton(element, options);
  }

  prompt() {
    google.accounts.id.prompt();
  }

  cancel() {
    google.accounts.id.cancel();
  }
}
