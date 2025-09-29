import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FooterComponent } from './footer/footer.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DrawerModule } from 'primeng/drawer';
import { AnimateOnScrollModule } from 'primeng/animateonscroll';
import { NgxTypedJsModule } from 'ngx-typed-js';
import { CardModule } from 'primeng/card';
import { MenuModule } from 'primeng/menu';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { SkeletonModule } from 'primeng/skeleton';
import { TabsModule } from 'primeng/tabs';
import { DialogModule } from 'primeng/dialog';
import { GoBackDirective } from './directives/go-back/go-back.directive';
import { MessageModule } from 'primeng/message';
import { LoadingButtonComponent } from './loading-button/loading-button.component';
import { AccordionModule } from 'primeng/accordion';
import { DynamicDialogModule } from 'primeng/dynamicdialog';

@NgModule({
  declarations: [FooterComponent, GoBackDirective, LoadingButtonComponent],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    ButtonModule,
    DrawerModule,
    AnimateOnScrollModule,
    NgxTypedJsModule,
    CardModule,
    ToastModule,
    SkeletonModule,
    MenuModule,
    TabsModule,
    DialogModule,
    MessageModule,
    AccordionModule,
    DynamicDialogModule,
  ],
  providers: [MessageService],
  exports: [
    FooterComponent,
    FormsModule,
    ReactiveFormsModule,
    ButtonModule,
    DrawerModule,
    AnimateOnScrollModule,
    NgxTypedJsModule,
    CardModule,
    ToastModule,
    SkeletonModule,
    MenuModule,
    TabsModule,
    DialogModule,
    GoBackDirective,
    MessageModule,
    LoadingButtonComponent,
    AccordionModule,
    DynamicDialogModule,
  ],
})
export class SharedModule {}
