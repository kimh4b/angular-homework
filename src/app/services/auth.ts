import { Injectable, signal } from '@angular/core';

interface User {
  id: number;
  email: string;
  role: 'admin' | 'customer';
}

@Injectable({
  providedIn: 'root',
})
export class Auth {
  currentUser = signal<User | null>(null);
  constructor() {
    this.restoreUser();
  }

  login() {
    
    const user = {
      id: 1,
      email: 'admin@example.com',
      role: 'admin' as const,
    };

    this.currentUser.set(user);
    localStorage.setItem('user', JSON.stringify(user));
  }

  restoreUser() {
    const savedUser = localStorage.getItem('user');

    if (savedUser) {
      this.currentUser.set(JSON.parse(savedUser));
    }
  }

  logout() {
    this.currentUser.set(null);
    localStorage.removeItem('user');
  }

  isLoggedIn() {
    return this.currentUser() !== null;
  }

  isAdmin() {
    return this.currentUser()?.role === 'admin';
  }
}
