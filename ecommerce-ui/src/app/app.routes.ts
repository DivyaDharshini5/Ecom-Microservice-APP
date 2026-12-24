import { Routes } from '@angular/router';
import { Inventory } from './pages/inventory/inventory';
import { Orders } from './pages/orders/orders';

export const routes: Routes = [
  { path: '', redirectTo: 'inventory', pathMatch: 'full' },
  { path: 'inventory', component: Inventory },
  { path: 'orders', component: Orders }
];
