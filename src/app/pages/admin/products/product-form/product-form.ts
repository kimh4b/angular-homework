import { Component, inject, input} from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Product } from '../../../../services/products';
import { HttpClient } from '@angular/common/http';

export type ProductFormValue = Omit<Product, 'id'>;

@Component({
  selector: 'app-product-form',
  imports: [ReactiveFormsModule],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
})
export class ProductForm {
  private fb = inject(NonNullableFormBuilder);
  private http = inject(HttpClient);

  submitLabel = input('Save Product');

  form = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    price: [0, [Validators.required, Validators.min(0.01)]],
    category: ['', Validators.required],
    image: ['', Validators.required],
    description: ['', Validators.required],
    rating: this.fb.group({
      rate: [0, [Validators.min(0), Validators.max(5)]],
      count: [0, Validators.min(0)],
    }),
  });

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    
    this.createProduct();
  }

  createProduct() {
    this.http.post('http://localhost:3000/products', this.form.getRawValue()).subscribe({
      next: () => {
        this.form.reset();
      },
    });
  }
}
