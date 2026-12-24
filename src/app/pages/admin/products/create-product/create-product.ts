import { Component } from '@angular/core';
import { ProductForm } from '../product-form/product-form';
@Component({
  selector: 'app-create-product',
  imports: [ProductForm],
  templateUrl: './create-product.html',
  styleUrl: './create-product.css',
})
export class CreateProduct {}
