import { Component, OnInit, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product, Products as ProductService } from '../../../services/products';

@Component({
  selector: 'app-products',
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {
  private readonly productsService = inject(ProductService);

  readonly products = signal<Product[]>([]);
  readonly loading = signal(false);
  readonly errorMessage = signal<string | null>(null);

  ngOnInit() {
    this.loadProducts();
  }

  async loadProducts() {
    this.loading.set(true);
    this.errorMessage.set(null);

    try {
      const data = await this.productsService.getAll();
      this.products.set(data);
    } catch (err: any) {
      this.errorMessage.set(err?.message ?? 'Failed to load products.');
    } finally {
      this.loading.set(false);
    }
  }

  async deleteProduct(id: string) {
    if (!confirm('Delete this product?')) return;

    this.errorMessage.set(null);

    try {
      await this.productsService.delete(id);
      this.products.update((list) => list.filter((p) => p.id !== id));
    } catch (err: any) {
      this.errorMessage.set(err?.message ?? 'Failed to delete product.');
    }
  }
}
