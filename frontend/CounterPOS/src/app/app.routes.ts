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
      },

      { path: 'products/new', loadComponent: () => import('./features/products/pages/product-form/product-form').then(m => m.ProductForm) },
      { path: 'categories', loadComponent: () => import('./features/categories/pages/category-list/category-list').then(m => m.CategoryList) },
      { path: 'sales', loadComponent: () => import('./features/sales/pages/sales-list/sales-list').then(m => m.SalesList) },
      { path: 'sales/:id', loadComponent: () => import('./features/sales/pages/sales-detail/sales-detail').then(m => m.SalesDetail) },
      { path: 'inventory', loadComponent: () => import('./features/inventory/pages/stock-list/stock-list').then(m => m.StockList) },
      { path: 'users', loadComponent: () => import('./features/users/pages/user-list/user-list').then(m => m.UserList) },
      { path: 'users/new', loadComponent: () => import('./features/users/pages/user-form/user-form').then(m => m.UserForm) },
      { path: 'account', loadComponent: () => import('./features/account/pages/profile/profile').then(m => m.Profile) },
      { path: 'settings', loadComponent: () => import('./features/settings/pages/settings/settings').then(m => m.Settings) },
      { path: 'shifts', loadComponent: () => import('./features/shifts/pages/shift/shift').then(m => m.Shift) },
      { path: 'reports', loadComponent: () => import('./features/reports/pages/reports/reports').then(m => m.Reports) },
      { path: 'customers', loadComponent: () => import('./features/customers/pages/customer-list/customer-list').then(m => m.CustomerList) },
      { path: 'suppliers', loadComponent: () => import('./features/suppliers/pages/supplier-list/supplier-list').then(m => m.SupplierList) },
      { path: 'receipt-editor', loadComponent: () => import('./features/receipt-editor/pages/receipt-editor/receipt-editor').then(m => m.ReceiptEditor) },
      { path: 'customers/new', loadComponent: () => import('./features/customers/pages/customer-form/customer-form').then(m => m.CustomerForm) },
      { path: 'suppliers/new', loadComponent: () => import('./features/suppliers/pages/supplier-form/supplier-form').then(m => m.SupplierForm) },
    ]
  },

  {
    path: '**',
    redirectTo: 'dashboard'
  }

];