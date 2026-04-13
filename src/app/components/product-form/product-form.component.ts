import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.scss'
})
export class ProductFormComponent implements OnChanges {
  @Input() product?: Product;
  @Input() isAdmin = false;
  @Output() saved = new EventEmitter<void>();

  form: FormGroup;

  constructor(private fb: FormBuilder, private service: ProductService) {
    this.form = this.fb.group({
      id: [],
      name: [''],
      description: [''],
      price: [0],
      stock: [0]
    });
  }

  ngOnChanges() {
    if (this.product) {
      this.form.patchValue(this.product);
    } else {
      this.form.reset({ name: '', description: '', price: 0, stock: 0 });
    }
  }

  save() {
    const data = this.form.value;
    if (data.id) {
      this.service.update(data.id, data).subscribe(() => {
        this.saved.emit();
        this.form.reset();
      });
    } else {
      this.service.create(data).subscribe(() => {
        this.saved.emit();
        this.form.reset();
      });
    }
  }

  resetForm() {
    this.form.reset({ name: '', description: '', price: 0, stock: 0 });
  }
}
