import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-loading-button',
  standalone: false,
  templateUrl: './loading-button.component.html',
  styleUrl: './loading-button.component.css',
})
export class LoadingButtonComponent {
  @Input() loading: boolean = false;
  @Input() text: string = 'Submit';
  @Input() type: 'submit' | 'button' = 'submit';
  @Input() classes: string = 'btn btn-primary';
  @Input() disabled: boolean = false;
}
