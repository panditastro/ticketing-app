import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html'
})
export class LoginComponent {

  email = '';
  password = '';

  constructor(private authService: AuthService) {}

  login() {
    const data = {
      email: this.email,
      password: this.password
    };

    this.authService.login(data).subscribe({
      next: (res: any) => {
        console.log(res);

        // ✅ token save
        localStorage.setItem('token', res.token);

        alert('Login Success');
      },
      error: (err) => {
        console.error(err);
        alert('Login Failed');
      }
    });
  }
}