import { Component } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [],
  templateUrl: './categories.component.html'
})
export class CategoriesComponent {
  categories: any[] = [];
  error = '';

  constructor(private api: ApiService) {}

  load() {
    this.api.getCategories().subscribe({
      next: (data) => this.categories = data,
      error: () => this.error = 'Failed to load. Make sure you are logged in.'
    });
  }
}
