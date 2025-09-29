import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-project-list',
  standalone: false,
  templateUrl: './project-list.component.html',
  styleUrl: './project-list.component.css',
})
export class ProjectListComponent {
  @Input() projects: any[] = [];
  @Input() categoryColors: { [key: string]: string } = {};
}
