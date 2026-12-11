import { Component, signal, computed, effect, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Products, Product } from './services/products';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  title = signal('Angular-Lesson');

  productsService = inject(Products)
  products = toSignal(this.productsService.getProducts(), { initialValue: []});
  searchQuery = signal('');
  filteredProducts = computed(()=>{
    const searchText = this.searchQuery().trim().toLowerCase();
    return this.products().filter((p) => p.title.toLowerCase().includes(searchText));
  })


  cartItem = signal<Product[]>([]);
  cartCount = computed(() => this.cartItem().length);

  constructor(){
    
    const savedCart = localStorage.getItem('cart');
    if(savedCart){
      this.cartItem.set(JSON.parse(savedCart));
    }

    effect(() => {
      const savedData = JSON.stringify(this.cartItem());
      localStorage.setItem('cart', savedData);
    })
   
  }
  
  addToCart(product: Product){
    const exist = this.products().find((p) => p.id === product.id);
    if(exist){
      this.cartItem.update((cart) => [...cart, exist]);

    }
  }

  
}
