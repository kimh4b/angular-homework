import { Injectable, computed, inject, signal} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';

export interface Product {
  id: number,
  title: string,
  price: number,
  description: string,
  category: string,
  image: string,
}

export interface CartItem extends Product {
  quantity: number;
}

@Injectable({
  providedIn: 'root',
})

export class Products {
  
  private http = inject(HttpClient);
  products = toSignal(this.getProducts(), { initialValue: [] });
  
  cartItem = signal<CartItem[]>([]);
  cartCount = computed(() => this.cartItem().length);

  getProducts(){
    return this.http.get<Product[]>('https://fakestoreapi.com/products');
  }

}
