import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { catchError, finalize, map, Observable, of, switchMap, tap } from 'rxjs';

export interface User { username: string; fullName: string; role: string; }

@Service()
export class Auth {
  private http = inject(HttpClient);
  readonly user = signal<User | null>(null);

  loadUser(): Observable<User | null> {
    return this.http.get<User>('/api/auth/me').pipe(
      catchError(() => of(null)),
      tap(user => this.user.set(user)),
    );
  }

  login(username: string, password: string): Observable<User | null> {
    const body = new HttpParams().set('username', username).set('password', password);
    // the first call makes sure the CSRF cookie exists
    return this.loadUser().pipe(
      switchMap(() => this.http.post('/api/auth/login', body)),
      switchMap(() => this.loadUser()),
    );
  }

  logout(): Observable<unknown> {
    return this.http.post('/api/auth/logout', null).pipe(finalize(() => this.user.set(null)));
  }
}