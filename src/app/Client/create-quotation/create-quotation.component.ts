import { Component } from '@angular/core';
import { FormArray, NgForm } from '@angular/forms';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MenuItem, MenuItemCommandEvent } from 'primeng/api';
interface Model {
  name: string;
  category: string;
  description: string;
  specification: string;
  quantity: null | number;
  unit: string;
  id: string | null | number;
}
@Component({
  selector: 'app-create-quotation',
  standalone: false,
  templateUrl: './create-quotation.component.html',
  styleUrl: './create-quotation.component.css',
})
export class CreateQuotationComponent {
  visible: boolean = false;
  def: Model = {
    name: '',
    category: '',
    description: '',
    specification: '',
    quantity: null,
    unit: '',
    id: null,
  };
  model: Model = {
    name: '',
    category: '',
    description: '',
    specification: '',
    quantity: null,
    unit: '',
    id: null,
  };

  quoteForm!: FormGroup;
  items: MenuItem[] | undefined;
  constructor(private fb: FormBuilder) {}

  selectedRow!: Model;

  openMenu(event: Event, list: Model, menu: any) {
    this.selectedRow = list;
    menu.toggle(event);
  }
  ngOnInit() {
    this.items = [
      {
        label: 'Edit',
        icon: 'pi pi-file-edit',
        command: () => this.showDialog(this.selectedRow),
      },
      {
        label: 'Delete',
        icon: 'pi pi-trash',
        command: () => this.handleDelete(this.selectedRow),
      },
    ];

    this.quoteForm = this.fb.group({
      id: [this.generateId()],
      name: [this.model.name, Validators.required],
      category: [this.model.category],
      description: [this.model.description],
      specification: [this.model.specification],
      quantity: [this.model.quantity, [Validators.min(1)]],
      unit: [this.model.unit],
      specificatio: this.fb.array([]),
    });
  }
  showDialog(obj: Model) {
    this.model = obj;
    this.quoteForm.setValue(obj);
    this.visible = true;
  }

  products: Model[] = [
    {
      name: 'Tender bill',
      unit: '250 cm',
      quantity: 20,
      category: 'Large',
      description: '',
      specification: '',
      id: 1,
    },
    {
      name: 'Tender bill',
      unit: '250 cm',
      quantity: 20,
      category: 'Large',
      description: '',
      specification: '',
      id: 2,
    },
    {
      name: 'Tender bill',
      unit: '250 cm',
      quantity: 20,
      category: 'Large',
      description: '',
      specification: '',
      id: 3,
    },
    {
      name: 'Tender bill',
      unit: '250 cm',
      quantity: 20,
      category: 'Large',
      description: '',
      specification: '',
      id: 4,
    },
  ];
  generateId(): string {
    return 'Q-' + Math.random().toString(36).substring(2, 8);
  }
  handleSubmit() {
    if (this.quoteForm.invalid) return;

    const formValue = this.quoteForm.value;

    const index = this.products.findIndex((x) => x.id === formValue.id);

    if (index > -1) {
      this.products[index] = { ...this.products[index], ...formValue };
      this.products = [...this.products];
    } else {
      this.products = [...this.products, formValue];
    }

    this.visible = false;
  }

  handleDelete(prod: Model) {
    this.products = this.products.filter((x) => x.id !== prod.id);
  }
  get items(): FormArray {
    return this.myForm.get('items') as FormArray;
  }
  newItem(): FormGroup {
    return this.fb.group({
      name: ['', Validators.required],
    });
  }

  addItem() {
    this.items.push(this.newItem());
  }

  removeItem(i: number) {
    this.items.removeAt(i);
  }
}
