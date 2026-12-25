import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { Auth } from '../../../../core/services/auth.js';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private readonly authService = inject(Auth);
  private readonly router = inject(Router);

  readonly form = inject(NonNullableFormBuilder).group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  });

  readonly error = signal('');

  onLogin(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.error.set('');
    const { username, password } = this.form.getRawValue();
    this.authService.login(username, password).subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: err => this.error.set(
        err.status === 401 ? 'Wrong username or password.' : 'Cannot reach the server.'),
    });
  }
}