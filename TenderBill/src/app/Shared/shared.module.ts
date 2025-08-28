import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FooterComponent } from './footer/footer.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';

//im

@NgModule({
  declarations: [FooterComponent],
  imports: [CommonModule, FormsModule, ReactiveFormsModule, ButtonModule],
  exports: [FooterComponent, FormsModule, ReactiveFormsModule],
})
export class SharedModule {}
