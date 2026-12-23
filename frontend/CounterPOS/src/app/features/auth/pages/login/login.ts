import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import { Auth } from '../../../../core/services/auth.js';

@Component({
  imports: [],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {

  private authService = inject(Auth);
  private router = inject(Router);

  onLogin() {

    // Temporary demonstration
    this.authService.login();

    this.router.navigate(['/dashboard']);
  }
}