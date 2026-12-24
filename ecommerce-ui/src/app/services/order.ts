import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Order {
  orderId: number;
  productId: number;
  qty: number;
  orderStatus: string;
}
//Defines the expected structure of a typescript object
//this structure describes the json response from the backned.similar to @Entity class which describes the database table.
@Injectable({
  providedIn: 'root'
})
export class OrderService {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:8080';

  placeOrder(order: {
    productId: number;
    qty: number;
  }): Observable<Order> {

    return this.http.post<Order>(
      `${this.apiUrl}/placeorder`,
      order
    );
  }

  getOrder(orderId: number): Observable<Order> {

    return this.http.get<Order>(
      `${this.apiUrl}/getorders/${orderId}`
    );
  }
}
