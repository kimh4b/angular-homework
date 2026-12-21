import { Component, computed, inject, signal } from '@angular/core';
import { Product, Products } from '../../../../services/products';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-card',
  imports: [FormsModule],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  productsService = inject(Products);
  private router = inject(Router);
  products = this.productsService.products;
  

  searchQuery = signal('');
  filteredProducts = computed(() => {
    const list = this.products.value()?.products ?? [];
    const searchText = this.searchQuery().trim().toLowerCase();
    return list.filter((p) => p.title.toLowerCase().includes(searchText));
  });
  
  addToCart(product: Product, event?: Event){
    this.productsService.addToCart(product, event);
  }
  



  goToProductDetail(productId: number){
    this.router.navigate(['/product-list', productId]);
  }
  
}
