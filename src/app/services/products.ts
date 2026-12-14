import { Injectable, computed, inject, signal} from '@angular/core';
import { HttpClient, httpResource } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';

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
  
  private http = inject(HttpClient);
  products = httpResource<ProductResponse>(() => "https://dummyjson.com/products");
  
  cartItem = signal<CartItem[]>([]);
  cartCount = computed(() => this.cartItem().length);

  

}
