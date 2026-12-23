import { Injectable, signal, Service } from '@angular/core';



@Service()
export class Auth {

  private authenticated = signal(false);

  isAuthenticated() {
    return this.authenticated();
  }

  login() {
    this.authenticated.set(true);
  }

  logout() {
    this.authenticated.set(false);
  }
}