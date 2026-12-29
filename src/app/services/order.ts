import { Injectable, inject } from '@angular/core';
import { Supabase } from './supabase';
import { Auth } from './auth';
import { CartService } from './cart';

export interface Order {
  id: string;
  user_id: string | null;
  total_amount: number;
  status: string;
  payment_method: string;
  shipping_address: string;
  phone: string;
  created_at: string;
}

export interface CheckoutPayload {
  shipping_address: string;
  phone: string;
}

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  private readonly supabase = inject(Supabase);
  private readonly auth = inject(Auth);
  private readonly cartService = inject(CartService);

  async checkoutWithCash(payload: CheckoutPayload): Promise<Order> {
    const user = this.auth.user();
    if (!user) {
      throw new Error('You must be signed in to complete checkout.');
    }

    const items = this.cartService.items();
    if (items.length === 0) {
      throw new Error('Your cart is empty.');
    }

    const totalAmount = this.cartService.totalPrice();

    // 1. Create the order with Cash payment method
    const { data: order, error: orderError } = await this.supabase.client
      .from('orders')
      .insert({
        user_id: user.id,
        total_amount: totalAmount,
        status: 'pending',
        payment_method: 'cash',
        shipping_address: payload.shipping_address,
        phone: payload.phone,
      })
      .select()
      .single();

    if (orderError) throw orderError;

    // 2. Insert order items
    const orderItemsPayload = items.map((item) => ({
      order_id: order.id,
      product_id: item.product_id,
      quantity: item.quantity,
      unit_price: Number(item.products?.price ?? 0),
    }));

    const { error: itemsError } = await this.supabase.client
      .from('order_items')
      .insert(orderItemsPayload);

    if (itemsError) throw itemsError;

    // 3. Clear the customer's cart
    await this.cartService.clearCart();

    return order as Order;
  }

  async getMyOrders(): Promise<Order[]> {
    const user = this.auth.user();
    if (!user) return [];

    const { data, error } = await this.supabase.client
      .from('orders')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return (data as Order[]) ?? [];
  }
}
