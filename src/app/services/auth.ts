import { Injectable, computed, inject, signal } from '@angular/core';
import { User } from '@supabase/supabase-js';
import { Supabase } from './supabase';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private readonly supabase = inject(Supabase);

  private readonly _user = signal<User | null>(null);
  private readonly _role = signal<string | null>(null);
  private readonly _loading = signal<boolean>(true);

  readonly user = this._user.asReadonly();
  readonly role = this._role.asReadonly();
  readonly isLoggedIn = computed(() => !!this._user());
  readonly isAdmin = computed(() => this._role() === 'admin');
  readonly loading = this._loading.asReadonly();

  constructor() {
    this.initSession();
  }

  private async initSession() {
    const { data } = await this.supabase.client.auth.getSession();
    const user = data.session?.user ?? null;
    this._user.set(user);

    if (user) {
      await this.loadRole(user.id);
    }
    this._loading.set(false);

    this.supabase.client.auth.onAuthStateChange(async (_event, session) => {
      const currentUser = session?.user ?? null;
      this._user.set(currentUser);
      if (currentUser) {
        await this.loadRole(currentUser.id);
      } else {
        this._role.set(null);
      }
    });
  }

  private async loadRole(userId: string) {
    const { data } = await this.supabase.client
      .from('profiles')
      .select('role')
      .eq('id', userId)
      .single();

    this._role.set(data?.role ?? null);
  }

  async signIn(email: string, password: string) {
    const { data, error } = await this.supabase.client.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
    if (data.user) {
      this._user.set(data.user);
      await this.loadRole(data.user.id);
    }
    return data;
  }

  async signUp(email: string, password: string, fullName: string, phone: string) {
    const { data, error } = await this.supabase.client.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          phone,
        },
      },
    });
    if (error) throw error;
    if (data.session?.user) {
      this._user.set(data.session.user);
      await this.loadRole(data.session.user.id);
    }
    return data;
  }

  async signOut() {
    await this.supabase.client.auth.signOut();
    this._user.set(null);
    this._role.set(null);
  }

  async logout() {
    await this.signOut();
  }
}
