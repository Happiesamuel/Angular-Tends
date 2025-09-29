import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Quotation } from '../../Models/Quotations';
import { DynamicDialogRef } from 'primeng/dynamicdialog';

@Component({
  selector: 'app-add-project',
  standalone: false,
  templateUrl: './add-project.component.html',
  styleUrl: './add-project.component.css',
})
export class AddProjectComponent implements OnInit {
  constructor(private fb: FormBuilder, public ref: DynamicDialogRef) {}

  ngOnInit(): void {
    this.projectForm = this.fb.group({
      name: [''],
      category: [''],
      customCategory: [''],
      description: [''],
      quotationIds: [[]],
    });
  }
  @Output() projectCreated = new EventEmitter<any>();

  projectForm!: FormGroup;

  // Mock existing quotations (replace with API later)
  quotations: Quotation[] = [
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
      description: 'Full repainting',
    },
    {
      id: 'Q103',
      name: 'Electrical Setup',
      date: '2025-09-23',
      description: 'Wiring & lighting',
    },
  ];

  selectedQuotations: string[] = [];

  toggleQuotation(id: string) {
    if (this.selectedQuotations.includes(id)) {
      this.selectedQuotations = this.selectedQuotations.filter((q) => q !== id);
    } else {
      this.selectedQuotations.push(id);
    }
    this.projectForm.patchValue({ quotations: this.selectedQuotations });
  }

  onSubmit() {
    if (this.projectForm.valid) {
      let formValue = this.projectForm.value;

      // If category is "Others", replace with customCategory
      if (formValue.category === 'Others' && formValue.customCategory) {
        formValue.category = formValue.customCategory;
      }
      delete formValue.customCategory; // cleanup before sending

      console.log(formValue);
      // send to backend
    }
  }
}
