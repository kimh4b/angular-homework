import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Supabase } from './supabase';
import { Auth } from './auth';
import { Product } from './products';

export interface CartItem {
  id: string;
  user_id: string;
  product_id: string;
  quantity: number;
  created_at: string;
  products: Product | null;
}

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private readonly supabase = inject(Supabase);
  private readonly auth = inject(Auth);
  private readonly router = inject(Router);

  readonly items = signal<CartItem[]>([]);
  readonly loading = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly cartCount = computed(() =>
    this.items().reduce((total, item) => total + item.quantity, 0),
  );

  readonly totalPrice = computed(() =>
    this.items().reduce(
      (sum, item) => sum + Number(item.products?.price ?? 0) * item.quantity,
      0,
    ),
  );

  constructor() {
    effect(() => {
      const user = this.auth.user();
      if (user) {
        this.loadCart();
      } else {
        this.items.set([]);
        this.errorMessage.set(null);
      }
    });
  }

  async loadCart(): Promise<void> {
    const user = this.auth.user();
    if (!user) {
      this.items.set([]);
      return;
    }

    this.loading.set(true);
    this.errorMessage.set(null);

    try {
      const { data, error } = await this.supabase.client
        .from('cart_items')
        .select('*, products(*, categories(name))')
        .eq('user_id', user.id)
        .order('created_at', { ascending: true });

      if (error) throw error;
      this.items.set((data as CartItem[]) ?? []);
    } catch (err: any) {
      this.errorMessage.set(err?.message ?? 'Failed to load cart.');
    } finally {
      this.loading.set(false);
    }
  }

  async addToCart(product: Product, event?: Event): Promise<boolean> {
    event?.stopPropagation();

    const user = this.auth.user();
    if (!user) {
      await this.router.navigate(['/login'], {
        queryParams: {
          returnUrl: this.router.url,
          message: 'Please sign in to add items to your cart.',
        },
      });
      return false;
    }

    this.errorMessage.set(null);

    try {
      const existing = this.items().find((i) => i.product_id === product.id);

      if (existing) {
        await this.updateQuantity(existing.id, existing.quantity + 1);
      } else {
        const { data, error } = await this.supabase.client
          .from('cart_items')
          .insert({
            user_id: user.id,
            product_id: product.id,
            quantity: 1,
          })
          .select('*, products(*, categories(name))')
          .single();

        if (error) throw error;
        if (data) {
          this.items.update((list) => [...list, data as CartItem]);
        }
      }
      return true;
    } catch (err: any) {
      this.errorMessage.set(err?.message ?? 'Failed to add item to cart.');
      return false;
    }
  }

  async updateQuantity(cartItemId: string, quantity: number): Promise<void> {
    if (quantity <= 0) {
      await this.removeItem(cartItemId);
      return;
    }

    this.errorMessage.set(null);

    try {
      const { error } = await this.supabase.client
        .from('cart_items')
        .update({ quantity })
        .eq('id', cartItemId);

      if (error) throw error;
      this.items.update((list) =>
        list.map((item) => (item.id === cartItemId ? { ...item, quantity } : item)),
      );
    } catch (err: any) {
      this.errorMessage.set(err?.message ?? 'Failed to update quantity.');
    }
  }

  async removeItem(cartItemId: string): Promise<void> {
    this.errorMessage.set(null);

    try {
      const { error } = await this.supabase.client
        .from('cart_items')
        .delete()
        .eq('id', cartItemId);

      if (error) throw error;
      this.items.update((list) => list.filter((item) => item.id !== cartItemId));
    } catch (err: any) {
      this.errorMessage.set(err?.message ?? 'Failed to remove item.');
    }
  }

  async clearCart(): Promise<void> {
    const user = this.auth.user();
    if (!user) {
      this.items.set([]);
      return;
    }

    const { error } = await this.supabase.client
      .from('cart_items')
      .delete()
      .eq('user_id', user.id);

    if (error) throw error;
    this.items.set([]);
  }
}
