import { Component } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CurrencyPipe, DatePipe],
  templateUrl: './orders.component.html'
})
export class OrdersComponent {
  orders: any[] = [];
  error = '';

  constructor(private api: ApiService) {}

  load() {
    this.api.getOrders().subscribe({
      next: (data) => this.orders = data,
      error: () => this.error = 'Failed to load. Make sure you are logged in.'
    });
  }
}
