import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { OrderService } from '../../services/order';
import type { Order } from '../../services/order';

@Component({
  imports: [FormsModule],
  selector: 'app-orders',
  styleUrl: './orders.css',
  templateUrl: './orders.html',
})
export class Orders {

  private orderService = inject(OrderService);
  private cdr = inject(ChangeDetectorRef);

  productId: number | null = null;
  qty: number | null = null;
  searchOrderId: number | null = null;

  order: Order | null = null;

  message = '';
  error = '';

  // Place a new order
  placeOrder() {

    this.message = '';
    this.error = '';
    this.order = null;

    // Validate product ID and quantity
    if (this.productId === null ||
        !Number.isInteger(this.productId) ||
        this.productId <= 0 ||
        this.qty === null ||
        !Number.isInteger(this.qty) ||
        this.qty <= 0) {

      this.error = 'Enter a valid product ID and quantity.';
      return;
    }

    // Call Spring Boot Order Service
    this.orderService.placeOrder({
      productId: this.productId,
      qty: this.qty
    }).subscribe({

      next: (response) => {//saves the response json from orderservice

        console.log('Order placed:', response);

        this.order = response;
        this.message = response.orderStatus;

        // Notify Angular to update the UI
        this.cdr.markForCheck();
      },

      error: (err) => {

        console.error('Place Order API Error:', err);

        this.error = 'Unable to place order.';

        // Update UI when an error occurs
        this.cdr.markForCheck();
      }

    });
  }

  // Retrieve an existing order using order ID
  getOrder() {

    this.message = '';//resets the values
    this.error = '';
    this.order = null;

    // Validate order ID
    if (this.searchOrderId === null || // user entered is is take as searchOrderId
        !Number.isInteger(this.searchOrderId) ||
        this.searchOrderId <= 0) {

      this.error = 'Enter a valid order ID.';
      return;
    }

    // Call Spring Boot GET Order API
    this.orderService.getOrder(this.searchOrderId).subscribe({

      next: (response) => {//save the response from backend api

        console.log('Order received:', response);

        if (response) {

          this.order = response;
          this.message = 'Order retrieved successfully!';

        } else {

          this.error = 'No order data returned from backend.';
        }

        // Notify Angular to update the UI
        this.cdr.markForCheck();
      },

      error: (err) => {

        console.error('Order API error:', err);

        this.error = 'Failed to retrieve order.';

        // Update UI when an error occurs
        this.cdr.markForCheck();
      }

    });
  }
}
