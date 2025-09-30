import { Component } from '@angular/core';
import { FormArray, NgForm } from '@angular/forms';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MenuItem, MenuItemCommandEvent } from 'primeng/api';
import { ToastService } from '../../toast.service';
import { ResponseService } from '../../services/response/response.service';
import { Model, Quotation } from '../../model/quotation';
import { QuotationService } from '../../services/quotation/quotation.service';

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
    quantity: null,
    unit: '',
    id: null,
    specificationList: [],
  };
  model: Model = {
    name: '',
    category: '',
    description: '',
    quantity: null,
    unit: '',
    id: null,
    specificationList: [],
  };

  quoteForm!: FormGroup;
  items: MenuItem[] | undefined;
  constructor(
    private fb: FormBuilder,
    private toast: ToastService,
    private user: ResponseService,
    private quoteService: QuotationService
  ) {}
  isSubmitting: boolean = false;
  quotation: Quotation = {
    title: 'Text',
    description: 'List',
    items: [
      {
        name: 'Tender bill',
        unit: '250 cm',
        quantity: 20,
        category: 'Large',
        description: '',
        id: 1,
        specificationList: [{ key: 'color', value: 'red' }],
      },
      {
        name: 'Tender bill',
        unit: '250 cm',
        quantity: 20,
        category: 'Large',
        description: '',
        id: 2,
        specificationList: [],
      },
      {
        name: 'Tender bill',
        unit: '250 cm',
        quantity: 20,
        category: 'Large',
        description: '',
        id: 3,
        specificationList: [],
      },
      {
        name: 'Tender bill',
        unit: '250 cm',
        quantity: 20,
        category: 'Large',
        description: '',
        id: 4,
        specificationList: [],
      },
    ],
  };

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

    this.initForm();
  }

  private initForm(id: string = this.generateId()) {
    this.quoteForm = this.fb.group({
      id: [id],
      name: ['', Validators.required],
      category: [''],
      description: [''],
      quantity: [null, [Validators.min(1)]],
      unit: [''],
      specificationList: this.fb.array([this.newItem()]),
    });
  }
  editForm(obj: Model) {
    this.quoteForm = this.fb.group({
      id: [obj.id],
      name: [obj.name, Validators.required],
      category: [obj.category],
      description: [obj.description],
      quantity: [obj.quantity, [Validators.min(1)]],
      unit: [obj.unit],
      specificationList: this.fb.array(
        obj.specificationList.map((s: any) =>
          this.fb.group({
            key: [s.key],
            value: [s.value],
          })
        )
      ),
    });
  }

  showDialog(obj: Model) {
    this.visible = true;
    this.model = obj;

    if (!obj.id) {
      this.initForm();
    } else {
      this.editForm(obj);
    }
  }

  generateId(): string {
    return 'Q-' + Math.random().toString(36).substring(2, 8);
  }
  handleSubmit() {
    if (this.quoteForm.invalid) return;

    const formValue = this.quoteForm.value;

    const index = this.quotation.items.findIndex((x) => x.id === formValue.id);

    if (index > -1) {
      this.quotation.items[index] = {
        ...this.quotation.items[index],
        ...formValue,
      };
      this.quotation.items = [...this.quotation.items];
    } else {
      this.quotation.items = [...this.quotation.items, formValue];
    }

    this.visible = false;

    this.initForm();
  }
  handleDelete(prod: Model) {
    this.quotation.items = this.quotation.items.filter((x) => x.id !== prod.id);
  }
  get specificationList(): FormArray {
    return this.quoteForm.get('specificationList') as FormArray;
  }
  newItem(): FormGroup {
    return this.fb.group({
      key: [''],
      value: [''],
    });
  }

  addItem() {
    this.specificationList.push(this.newItem());
  }
  removeItemSafely(i: number) {
    if (this.specificationList.length > 1) {
      this.specificationList.removeAt(i);
    }
  }
  removeItem(i: number) {
    this.specificationList.removeAt(i);
  }
  trackByIndex(index: number): number {
    return index;
  }
  handleCancel() {
    this.visible = false;
    this.initForm();
  }

  handleSubmitQuotation() {
    if (!this.user.getUser()?.id) {
      this.toast.error('Failed to submit', 'Please login to continue');
    } else {
      if (!this.quotation.items.length) {
        this.toast.error(
          'Failed to submit',
          'Add at least one item to your quotation list'
        );
      }
      if (!this.quotation.title || !this.quotation.description) {
        this.toast.error(
          'Failed to submit',
          'Enter quotation name and description'
        );
      } else {
        const data = { ...this.quotation, userId: this.user.getUser()?.id };
        console.log(data);

        this.isSubmitting = true;

        this.quoteService
          .createQuotationManually(data)
          .subscribe({
            next: (res) => {
              console.log(res);
              this.toast.success('Login Successful', 'Welcome back!');
            },
            error: (err) => {
              console.error(' Error:', err);
            },
          })
          .add(() => {
            this.isSubmitting = false;
          });
      }
    }
  }
}
