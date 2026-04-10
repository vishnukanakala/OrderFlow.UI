import { Component } from '@angular/core';
import { LoginComponent } from './components/login/login.component';
import { ProductsComponent } from './components/products/products.component';
import { CategoriesComponent } from './components/categories/categories.component';
import { OrdersComponent } from './components/orders/orders.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [LoginComponent, ProductsComponent, CategoriesComponent, OrdersComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  activePage = 'login';
}
