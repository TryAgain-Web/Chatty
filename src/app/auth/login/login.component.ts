import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  form = {
    email: '',
    password: ''
  };

  loading = false;
  error = '';

  constructor(private http: HttpClient, private router: Router) {}

  submit() {
    if (!this.form.email || !this.form.password) {
      this.error = 'All fields are required';
      return;
    }

    this.loading = true;
    this.error = '';

    this.http.post<any>('http://localhost:3000/login', this.form)
      .subscribe({
        next: (res) => {
          this.loading = false;

          // store user (simple session)
          localStorage.setItem('user', JSON.stringify(res.user));

          // redirect
          this.router.navigate(['/chat']);
        },
        error: (err) => {
          this.loading = false;
          this.error = err.error?.message || 'Login failed';
        }
      });
  }
}
