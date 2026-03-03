import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

  form = {
    username: '',
    email: '',
    password: '',
    language: ''
  };

  loading = false;
  error = '';

  constructor(private http: HttpClient, private router: Router) {}

  submit() {
    if (!this.form.username || !this.form.email || !this.form.password) {
      this.error = 'All fields are required';
      return;
    }

    this.loading = true;
    this.error = '';

    this.http.post<any>('http://localhost:3000/register', this.form)
      .subscribe({
        next: () => {
          this.loading = false;
          this.router.navigate(['/login']);
        },
        error: (err) => {
          this.loading = false;
          this.error = err.error?.message || 'Registration failed';
        }
      });
  }
}
