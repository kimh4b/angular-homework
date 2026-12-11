import { Injectable, inject} from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface Product {
  id: number,
  title: string,
  price: number,
  description: string,
  category: string,
  image: string,
}

@Injectable({
  providedIn: 'root',
})

export class Products {
  
  private http = inject(HttpClient);


  getProducts(){
    return this.http.get<Product[]>('https://fakestoreapi.com/products');
  }
}
