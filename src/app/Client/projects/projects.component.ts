import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Project } from '../../Models/Projects';

@Component({
  selector: 'app-projects',
  standalone: false,
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css',
})
export class ProjectsComponent {
  tabs = [
    { title: 'Title 1', content: 'Content 1', value: '0' },
    { title: 'Title 2', content: 'Content 2', value: '1' },
    { title: 'Title 3', content: 'Content 3', value: '2' },
  ];
  projects: Project[] = [
    {
      id: 1,
      name: 'Office Renovation',
      description: 'Refit 3 rooms, paint & furniture',
      created: '2025-09-20',
      quotations: [
        {
          id: 'Q101',
          name: 'Furniture Supply',
          date: '2025-09-21',
          description: 'Tables, chairs...',
        },
        {
          id: 'Q102',
          name: 'Painting Works',
          date: '2025-09-22',
          description: 'Full repainting.',
        },
      ],
    },
    {
      id: 2,
      name: 'School Supplies',
      description: 'Books, pens and stationery',
      created: '2025-09-21',
      quotations: [
        {
          id: 'Q201',
          name: 'Textbooks',
          date: '2025-09-23',
          description: 'Mathematics texts',
        },
      ],
    },
  ];

  // holds active panel(s); for single mode, a number or index; for multiple, array
  activeIndex: number | number[] = 0;

  constructor(private router: Router) {}

  goToDetails(projectId: number, event: Event) {
    event.stopPropagation();
    this.router.navigate(['/projects', projectId]);
  }

  deleteProject(projectId: number, event: Event) {
    event.stopPropagation();
    if (confirm('Are you sure you want to delete this project?')) {
      this.projects = this.projects.filter((p) => p.id !== projectId);
    }
  }
}
