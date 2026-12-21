import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { httpResource } from '@angular/common/http';
import { Product, Products } from '../../../../services/products';

@Component({
  selector: 'app-product-detail',
  imports: [RouterLink],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail {
  private route = inject(ActivatedRoute);
  private productsService = inject(Products);

  
  productId = this.route.snapshot.paramMap.get('id');
  product = httpResource<Product>(() => `https://dummyjson.com/products/${this.productId}`);
  selectedImage = signal<string | null>(null);

  addToCart(product: Product){
    this.productsService.addToCart(product);
  }

  
}
