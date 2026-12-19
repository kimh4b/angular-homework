import { Injectable, computed, effect, signal} from '@angular/core';
import { httpResource } from '@angular/common/http';


export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  tags: string[];
  brand: string;
  thumbnail: string;
  images: string[];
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

  products = httpResource<ProductResponse>(() => "https://dummyjson.com/products");
  
  cartItem = signal<CartItem[]>([]);
  cartCount = computed(() =>
    this.cartItem().reduce((total, item) => total + item.quantity, 0),
  );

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

}
