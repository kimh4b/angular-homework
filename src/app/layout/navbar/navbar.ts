import { Component, signal, computed, inject } from '@angular/core';
import { LucideShoppingBag } from '@lucide/angular';
import { Router, RouterLink } from '@angular/router';
import { Products } from '../../services/products';
@Component({
  selector: 'app-navbar',
  imports: [LucideShoppingBag, RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  private productService = inject(Products);
  private router = inject(Router);
  isSideBarOpen = signal(false);
  cartItem = this.productService.cartItem;
  cartCount = computed(() =>
    this.cartItem().reduce((total, item) => total + item.quantity, 0),
  );

  totalPrice = computed(() =>
    this.cartItem().reduce((sum, item) => sum + item.price * item.quantity, 0),
  );

  toggleSideBar(){
    if(this.isSideBarOpen() == false){
      this.isSideBarOpen.set(true);
    }else{
      this.isSideBarOpen.set(false);
    }
  }

  goToLogin(){
    this.router.navigate(['/login']);
  }





  

}
