import { Location } from '@angular/common';
import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[appGoBack]',
  standalone: false,
})
export class GoBackDirective {
  constructor(private location: Location) {}

  @HostListener('click')
  GoBack() {
    this.location.back();
  }
}
