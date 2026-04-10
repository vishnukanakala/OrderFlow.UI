import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  username = 'admin';
  password = 'password123';
  message  = '';
  loggedIn = false;

  constructor(private api: ApiService) {}

  login() {
    this.api.login(this.username, this.password).subscribe({
      next: (res) => {
        this.api.setToken(res.token);
        this.loggedIn = true;
        this.message  = 'Login successful! Token saved.';
      },
      error: () => {
        this.message = 'Login failed. Check credentials.';
      }
    });
  }
}
