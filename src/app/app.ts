import { Component, signal, computed, effect } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  image: string;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  title = signal('Angular-Lesson');

  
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

  products: Product[] = [
    {
      id: 1,
      title: 'iPhone 16 Pro Max',
      description: 'Apple smartphone with a powerful A18 Pro chip and advanced camera system.',
      price: 1199,
      image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500',
    },
    {
      id: 2,
      title: 'MacBook Air M3',
      description: "Lightweight laptop with Apple's M3 chip and long battery life.",
      price: 1099,
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500',
    },
    {
      id: 3,
      title: 'Sony WH-1000XM5',
      description: 'Wireless headphones with premium noise cancellation and clear sound.',
      price: 399,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    },
    {
      id: 4,
      title: 'Nike Air Jordan 1',
      description: 'Classic basketball sneakers with a stylish design for everyday wear.',
      price: 180,
      image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=500',
    },
    {
      id: 5,
      title: 'Canon EOS R6',
      description: 'Professional mirrorless camera for photography and video recording.',
      price: 2499,
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500',
    },
  ];
  
  addToCart(product: Product){
    const exist = this.products.find((p) => p.id === product.id);
    if(exist){
      this.cartItem.update((cart) => [...cart, exist]);

    }
  }

  
}
