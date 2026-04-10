import { Component } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './products.component.html'
})
export class ProductsComponent {
  products: any[] = [];
  error = '';

  constructor(private api: ApiService) {}

  load() {
    this.api.getProducts().subscribe({
      next: (data) => this.products = data,
      error: () => this.error = 'Failed to load. Make sure you are logged in.'
    });
  }
}
