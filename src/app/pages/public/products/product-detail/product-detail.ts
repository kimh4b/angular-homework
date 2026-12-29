import { Component, OnInit, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Product, Products } from '../../../../services/products';
import { CartService } from '../../../../services/cart';

@Component({
  selector: 'app-product-detail',
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly productsService = inject(Products);
  private readonly cartService = inject(CartService);

  readonly product = signal<Product | null>(null);
  readonly loading = signal(false);
  readonly errorMessage = signal<string | null>(null);
  readonly added = signal(false);

  async ngOnInit() {
    const productId = this.route.snapshot.paramMap.get('id');
    if (!productId) {
      this.errorMessage.set('Product not found.');
      return;
    }

    this.loading.set(true);
    this.errorMessage.set(null);

    try {
      const data = await this.productsService.getById(productId);
      this.product.set(data);
    } catch (err: any) {
      this.errorMessage.set(err?.message ?? 'Failed to load product details.');
    } finally {
      this.loading.set(false);
    }
  }

  async addToCart(product: Product) {
    const ok = await this.cartService.addToCart(product);
    if (ok) {
      this.added.set(true);
      setTimeout(() => this.added.set(false), 1200);
    }
  }
}
