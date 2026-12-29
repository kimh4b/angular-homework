import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Products as ProductService } from '../../../services/products';
import { CategoryService } from '../../../services/category';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  private readonly productService = inject(ProductService);
  private readonly categoryService = inject(CategoryService);

  readonly productCount = signal(0);
  readonly categoryCount = signal(0);
  readonly loading = signal(false);

  async ngOnInit() {
    this.loading.set(true);
    try {
      const [products, categories] = await Promise.all([
        this.productService.getAll(),
        this.categoryService.getAll(),
      ]);
      this.productCount.set(products.length);
      this.categoryCount.set(categories.length);
    } finally {
      this.loading.set(false);
    }
  }
}
