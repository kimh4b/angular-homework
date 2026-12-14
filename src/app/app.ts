import { Component, signal, computed, effect, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Products, Product, CartItem } from './services/products';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {


  productsService = inject(Products);
  cartItem = this.productsService.cartItem;
  products = this.productsService.products;
  
  searchQuery = signal('');
  filteredProducts = computed(() => {
  const list = this.products.value()?.products ?? [];
  const searchText = this.searchQuery().trim().toLowerCase();
  return list.filter((p) => p.title.toLowerCase().includes(searchText));
});


  constructor() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      const savedItems = JSON.parse(savedCart) as CartItem[];
      const mergedItems = new Map<number, CartItem>();

      for (const item of savedItems) {
        const existing = mergedItems.get(item.id);
        const quantity = item.quantity ?? 1;
        mergedItems.set(
          item.id,
          existing
            ? { ...existing, quantity: existing.quantity + quantity }
            : { ...item, quantity },
        );
      }

      this.cartItem.set([...mergedItems.values()]);
    }

    effect(() => {
      const savedData = JSON.stringify(this.cartItem());
      localStorage.setItem('cart', savedData);
    });
  }

  addToCart(product: Product) {
    this.cartItem.update((cart) => {
      const exists = cart.some((item) => item.id === product.id);

      if (!exists) {
        return [...cart, { ...product, quantity: 1 }];
      }

      return cart.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
      );
    });
  }
}
