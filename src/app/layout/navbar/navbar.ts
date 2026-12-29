import { Component, signal, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { LucideShoppingBag } from '@lucide/angular';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../services/cart';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-navbar',
  imports: [LucideShoppingBag, RouterLink, CurrencyPipe],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  readonly cartService = inject(CartService);
  private readonly router = inject(Router);
  readonly auth = inject(Auth);

  isSideBarOpen = signal(false);
  cartItem = this.cartService.items;
  cartCount = this.cartService.cartCount;
  totalPrice = this.cartService.totalPrice;

  toggleSideBar() {
    this.isSideBarOpen.update((open) => !open);
  }

  goToLogin() {
    this.isSideBarOpen.set(false);
    this.router.navigate(['/login']);
  }

  goToRegister() {
    this.isSideBarOpen.set(false);
    this.router.navigate(['/register']);
  }

  goToCheckout() {
    this.isSideBarOpen.set(false);
    this.router.navigate(['/checkout']);
  }

  async increment(cartItemId: string, currentQty: number) {
    await this.cartService.updateQuantity(cartItemId, currentQty + 1);
  }

  async decrement(cartItemId: string, currentQty: number) {
    await this.cartService.updateQuantity(cartItemId, currentQty - 1);
  }

  async remove(cartItemId: string) {
    await this.cartService.removeItem(cartItemId);
  }

  async logout() {
    await this.auth.signOut();
    this.isSideBarOpen.set(false);
    await this.router.navigate(['/']);
  }
}
