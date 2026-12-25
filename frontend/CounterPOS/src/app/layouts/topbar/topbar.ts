
import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../core/services/auth';

@Component({
  imports: [RouterLink],
  selector: 'app-topbar',
  styleUrl: './topbar.scss',
  templateUrl: './topbar.html',
})
export class Topbar {
  private router = inject(Router);
  protected readonly auth = inject(Auth);

  logout() {
    this.auth.logout().subscribe(() => this.router.navigate(['/login']));
  }
}