import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductForm } from '../product-form/product-form';

@Component({
  selector: 'app-create-product',
  imports: [ProductForm],
  templateUrl: './create-product.html',
  styleUrl: './create-product.css',
})
export class CreateProduct {
  private readonly route = inject(ActivatedRoute);
  readonly productId = this.route.snapshot.paramMap.get('id');
}
