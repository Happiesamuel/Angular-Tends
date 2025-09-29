import { Component, Input } from '@angular/core';
import { Project } from '../../Models/Projects';

@Component({
  selector: 'app-project-grid',
  standalone: false,
  templateUrl: './project-grid.component.html',
  styleUrl: './project-grid.component.css',
})
export class ProjectGridComponent {
  @Input() projects: any[] = [];
  @Input() categoryColors: { [key: string]: string } = {};

  getCategoryColor(category: string): string {
    // fallback colors if category isn’t in the map
    return this.categoryColors[category] || 'bg-gray-100/50 text-gray-600';
  }
}
