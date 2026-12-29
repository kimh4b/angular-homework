import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../services/cart';
import { Order, OrderService } from '../../../services/order';

@Component({
  selector: 'app-checkout',
  imports: [ReactiveFormsModule, RouterLink, CurrencyPipe],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout {
  private readonly fb = inject(NonNullableFormBuilder);
  readonly cartService = inject(CartService);
  private readonly orderService = inject(OrderService);

  readonly loading = signal(false);
  readonly errorMessage = signal<string | null>(null);
  readonly completedOrder = signal<Order | null>(null);

  readonly form = this.fb.group({
    shipping_address: ['', [Validators.required, Validators.minLength(5)]],
    phone: ['', [Validators.required, Validators.minLength(6)]],
    payment_method: [{ value: 'cash', disabled: true }],
  });

  async onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    if (this.cartService.items().length === 0) {
      this.errorMessage.set('Your cart is empty.');
      return;
    }

    this.loading.set(true);
    this.errorMessage.set(null);

    try {
      const { shipping_address, phone } = this.form.getRawValue();
      const order = await this.orderService.checkoutWithCash({
        shipping_address,
        phone,
      });
      this.completedOrder.set(order);
    } catch (err: any) {
      this.errorMessage.set(err?.message ?? 'Failed to place order. Please try again.');
    } finally {
      this.loading.set(false);
    }
  }
}
