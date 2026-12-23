import { App } from './app';
import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [

  // Public routes
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/pages/login/login')
        .then(m => m.Login)
  },

  // Protected application routes
  {
    path: '',
    canActivate: [authGuard],

    loadComponent: () =>
      import('./layouts/main-layout/main-layout')
        .then(m => m.MainLayout),

    children: [

      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },

      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard')
            .then(m => m.Dashboard)
      },

      {
        path: 'pos',
        loadComponent: () =>
          import('./features/pos/pages/checkout/checkout')
            .then(m => m.Checkout)
      },

      {
        path: 'products',
        loadComponent: () =>
          import('./features/products/pages/product-list/product-list')
            .then(m => m.ProductList)
      }

    ]
  },

  {
    path: '**',
    redirectTo: 'dashboard'
  }

];