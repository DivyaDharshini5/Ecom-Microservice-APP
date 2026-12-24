import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InventoryService } from '../../services/inventory';
import type { Inventory as InventoryProduct } from '../../services/inventory';

@Component({
  imports: [FormsModule],
  selector: 'app-inventory',
  styleUrl: './inventory.css',
  templateUrl: './inventory.html',
})
export class Inventory {

  private inventoryService = inject(InventoryService);

  productName = '';// once user enters productName angular updates the property
  qty: number | null = null;
  searchId: number | null = null;

  product: InventoryProduct | null = null;

  message = '';
  error = '';

  addProduct() {
    this.message = '';
    this.error = '';

    if (!this.productName.trim() ||
        this.qty === null ||
        !Number.isInteger(this.qty) ||
        this.qty < 0) {
      this.error = 'Enter a valid product name and quantity.';
      return;
    }

    this.inventoryService.addProduct({  //This calls the Angular Inventory Service
      productName: this.productName.trim(),
      qty: this.qty
    }).subscribe({
      next: (response) => {
        this.product = response;// saves the product the server sent
        this.message = 'Product added successfully!';
        this.productName = '';// clears the form so that another product can be added
        this.qty = null;
      },
      error: () => {
        this.error = 'Failed to add product.';
      }
    });
  }

  getProduct() {
    this.message = '';// resets the fields
    this.error = '';
    this.product = null;

    if (this.searchId === null || // id entered by user
        !Number.isInteger(this.searchId) ||
        this.searchId <= 0) {
      this.error = 'Enter a valid product ID.';
      return;
    }

    this.inventoryService.getProduct(this.searchId).subscribe({//sends product id to beckend getbyid method
      next: (response) => {
        this.product = response;//saves the json response from backend
      },
      error: () => {
        this.error = 'Product not found.';
      }
    });
  }
}
