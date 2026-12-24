import { Injectable, computed, effect, inject, signal} from '@angular/core';
import { httpResource } from '@angular/common/http';
import { HttpClient } from '@angular/common/http';

export interface Product {
  id: string,
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number,
    count: number,
  };
}
export interface ProductResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}
export interface CartItem extends Product {
  quantity: number;
}

@Injectable({
  providedIn: 'root',
})

export class Products {

  products = httpResource<Product[]>(() => "http://localhost:3000/products");
  
  private http = inject(HttpClient);
  cartItem = signal<CartItem[]>([]);
  cartCount = computed(() =>
    this.cartItem().reduce((total, item) => total + item.quantity, 0),
  );



  constructor() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      const savedItems = JSON.parse(savedCart) as CartItem[];
      const mergedItems = new Map<string, CartItem>();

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
  
  addToCart(product: Product, event?: Event) {
    event?.stopPropagation();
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

  deleteProduct(id: string){
    this.http.delete(`http://localhost:3000/products/${id}`).subscribe({
      next: () => this.products.update((product) => (product ?? []).filter((p) => p.id !== id))
    })
  }

}
