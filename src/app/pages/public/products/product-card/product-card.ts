import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Product, Products } from '../../../../services/products';
import { Category, CategoryService } from '../../../../services/category';
import { CartService } from '../../../../services/cart';

@Component({
  selector: 'app-product-card',
  imports: [FormsModule, CurrencyPipe],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard implements OnInit {
  private readonly productsService = inject(Products);
  private readonly categoryService = inject(CategoryService);
  private readonly cartService = inject(CartService);
  private readonly router = inject(Router);

  readonly products = signal<Product[]>([]);
  readonly categories = signal<Category[]>([]);
  readonly loading = signal(false);
  readonly errorMessage = signal<string | null>(null);
  readonly addedProductId = signal<string | null>(null);

  readonly searchQuery = signal('');
  readonly selectedCategoryId = signal<string | null>(null);

  readonly filteredProducts = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const catId = this.selectedCategoryId();

    return this.products().filter((product) => {
      const matchesCategory = !catId || product.category_id === catId;
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        (product.description?.toLowerCase().includes(query) ?? false);

      return matchesCategory && matchesSearch;
    });
  });

  ngOnInit() {
    this.loadStorefront();
  }

  async loadStorefront() {
    this.loading.set(true);
    this.errorMessage.set(null);

    try {
      const [products, categories] = await Promise.all([
        this.productsService.getActive(),
        this.categoryService.getAll(),
      ]);
      this.products.set(products);
      this.categories.set(categories);
    } catch (err: any) {
      this.errorMessage.set(err?.message ?? 'Failed to load products.');
    } finally {
      this.loading.set(false);
    }
  }

  selectCategory(categoryId: string | null) {
    this.selectedCategoryId.set(categoryId);
  }

  clearFilters() {
    this.searchQuery.set('');
    this.selectedCategoryId.set(null);
  }

  async addToCart(product: Product, event?: Event) {
    const added = await this.cartService.addToCart(product, event);
    if (added) {
      this.addedProductId.set(product.id);
      setTimeout(() => {
        if (this.addedProductId() === product.id) {
          this.addedProductId.set(null);
        }
      }, 1200);
    }
  }

  goToProductDetail(productId: string) {
    this.router.navigate(['/product-list', productId]);
  }
}
