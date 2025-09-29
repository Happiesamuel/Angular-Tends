import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { Project } from '../../Models/Projects';
import { animate, style, transition, trigger } from '@angular/animations';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { AddProjectComponent } from '../add-project/add-project.component';

@Component({
  selector: 'app-projects',
  standalone: false,
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css',
  providers: [DialogService],
  animations: [
    trigger('fadeSlide', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(10px)' }),
        animate(
          '200ms ease-out',
          style({ opacity: 1, transform: 'translateY(0)' })
        ),
      ]),
      transition(':leave', [
        animate(
          '200ms ease-in',
          style({ opacity: 0, transform: 'translateY(-10px)' })
        ),
      ]),
    ]),
  ],
})
export class ProjectsComponent {
  ref: DynamicDialogRef | undefined;

  constructor(private router: Router, private dialogService: DialogService) {}

  AddProjectModal() {
    this.ref = this.dialogService.open(AddProjectComponent, {
      header: 'Add Project',
      modal: true,
      closable: true,
      dismissableMask: true,
      closeOnEscape: true,
      width: '50vw',
      breakpoints: {
        '1199px': '75vw',
        '575px': '90vw',
      },
    });
  }

  items:
    | {
        icon: string;
      }[]
    | undefined;

  viewMode: 'grid' | 'list' = 'grid'; // default is grid

  setView(mode: 'grid' | 'list') {
    this.viewMode = mode;
  }

  // projects: Project[] = [];

  projects: Project[] = [
    {
      id: 1,
      name: 'Office Renovation',
      description: 'Refit 3 rooms, paint & furniture',
      created: '2025-09-20',
      category: 'Personal',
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
        {
          id: 'Q103',
          name: 'Electrical Setup',
          date: '2025-09-23',
          description: 'Wiring & lighting.',
        },
      ],
    },
    {
      id: 2,
      name: 'School Supplies',
      description: 'Books, pens and stationery',
      created: '2025-09-21',
      category: 'Government',
      quotations: [
        {
          id: 'Q201',
          name: 'Textbooks',
          date: '2025-09-23',
          description: 'Mathematics texts',
        },
        {
          id: 'Q202',
          name: 'Stationery',
          date: '2025-09-24',
          description: 'Pens, rulers, erasers',
        },
      ],
    },
    {
      id: 3,
      name: 'Startup Website',
      description: 'Landing page and dashboard',
      created: '2025-09-22',
      category: 'Tech',
      quotations: [
        {
          id: 'Q301',
          name: 'UI/UX Design',
          date: '2025-09-23',
          description: 'Wireframes + mockups',
        },
        {
          id: 'Q302',
          name: 'Frontend Build',
          date: '2025-09-25',
          description: 'Angular + Tailwind',
        },
      ],
    },
    {
      id: 4,
      name: 'Market Expansion',
      description: 'Research and promotion for new products',
      created: '2025-09-23',
      category: 'Business',
      quotations: [
        {
          id: 'Q401',
          name: 'Market Survey',
          date: '2025-09-24',
          description: 'Target demographics',
        },
        {
          id: 'Q402',
          name: 'Promotion',
          date: '2025-09-25',
          description: 'Social media ads',
        },
      ],
    },
    {
      id: 5,
      name: 'Hospital Equipment',
      description: 'Procure MRI and X-ray machines',
      created: '2025-09-24',
      category: 'Health', // fallback
      quotations: [
        {
          id: 'Q501',
          name: 'MRI Scanner',
          date: '2025-09-26',
          description: 'High-resolution imaging',
        },
        {
          id: 'Q502',
          name: 'X-Ray Machine',
          date: '2025-09-27',
          description: 'Portable device',
        },
      ],
    },
    {
      id: 6,
      name: 'Teacher Training Program',
      description: 'Workshops for modern teaching techniques',
      created: '2025-09-25',
      category: 'Education', // fallback
      quotations: [
        {
          id: 'Q601',
          name: 'Workshop Materials',
          date: '2025-09-26',
          description: 'Handouts + guides',
        },
        {
          id: 'Q602',
          name: 'Venue Booking',
          date: '2025-09-27',
          description: 'Conference hall',
        },
      ],
    },
  ];

  // recentPreviews: { name: string; date: string }[] = [];

  recentPreviews = [
    { name: 'Project Alpha', date: '2 hours ago' },
    { name: 'Project Beta', date: 'Yesterday' },
    { name: 'Project Gamma', date: '3 days ago' },
    { name: 'Office Renovation', date: '3 days ago' },
    { name: 'School Supplies', date: '3 days ago' },
    { name: 'Website Redesign', date: '4 days ago' },
    { name: 'Mobile App Launch', date: '5 days ago' },
    { name: 'Community Event', date: '6 days ago' },
    { name: 'Client Feedback', date: '1 week ago' },
    { name: 'Team Meeting Notes', date: '1 week ago' },
    { name: 'Budget Planning', date: '2 weeks ago' },
    { name: 'System Upgrade', date: '2 weeks ago' },
    { name: 'Research Paper Draft', date: '3 weeks ago' },
    { name: 'Marketing Campaign', date: '3 weeks ago' },
    { name: 'User Survey Results', date: '1 month ago' },
    { name: 'Quarterly Report', date: '1 month ago' },
    { name: 'Workshop Materials', date: '1 month ago' },
    { name: 'Supplier Contracts', date: '2 months ago' },
    { name: 'Training Session', date: '2 months ago' },
    { name: 'Product Roadmap', date: '2 months ago' },
  ];

  categoryColors: { [key: string]: string } = {
    Government: 'bg-green-100/50 text-green-600',
    Business: 'bg-yellow-100/50 text-yellow-600',
    Tech: 'bg-lime-100/50 text-lime-600', // replaced blue with cyan
    Personal: 'bg-purple-100/50 text-purple-600',
  };

  getCategoryColor(category: string): string {
    // fallback colors if category isn’t in the map
    return this.categoryColors[category] || 'bg-gray-100/50 text-gray-600';
  }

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
