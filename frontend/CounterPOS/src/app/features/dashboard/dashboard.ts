import { CurrencyPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';

interface DashboardData {
  summary: { todayCents: number; todayOrders: number; monthCents: number; lastMonthCents: number };
  latest: { receiptNo: string; createdAt: string; totalCents: number }[];
  lowStock: { name: string; stockQty: number }[];
}

const EMPTY: DashboardData = {
  summary: { todayCents: 0, todayOrders: 0, monthCents: 0, lastMonthCents: 0 },
  latest: [],
  lowStock: [],
};

@Component({
  selector: 'app-dashboard',
  imports: [CurrencyPipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  readonly data = toSignal(
    inject(HttpClient).get<DashboardData>('/api/dashboard').pipe(
      catchError(err => {
        console.error('Dashboard failed to load', err);
        return of(EMPTY);
      }),
    ),
    { initialValue: EMPTY },
  );
}