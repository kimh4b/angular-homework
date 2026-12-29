import { Injectable, inject } from '@angular/core';
import { Supabase } from './supabase';

export interface Category {
  id: string;
  name: string;
  slug: string;
  created_at: string;
}

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  private readonly supabase = inject(Supabase);

  async getAll(): Promise<Category[]> {
    const { data, error } = await this.supabase.client
      .from('categories')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data ?? [];
  }

  async create(name: string, slug: string): Promise<Category> {
    const { data, error } = await this.supabase.client
      .from('categories')
      .insert({ name, slug })
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async update(id: string, name: string, slug: string): Promise<Category> {
    const { data, error } = await this.supabase.client
      .from('categories')
      .update({ name, slug })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async delete(id: string): Promise<void> {
    const { error } = await this.supabase.client
      .from('categories')
      .delete()
      .eq('id', id);

    if (error) throw error;
  }
}
