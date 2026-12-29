import { Injectable, inject } from '@angular/core';
import { Supabase } from './supabase';

export interface Product {
  id: string;
  category_id: string | null;
  name: string;
  description: string | null;
  price: number;
  stock_quantity: number;
  image_url: string | null;
  created_at: string;
  categories?: { name: string } | null;
}

export interface ProductPayload {
  category_id: string | null;
  name: string;
  description: string | null;
  price: number;
  stock_quantity: number;
  image_url: string | null;
}

@Injectable({
  providedIn: 'root',
})
export class Products {
  private readonly supabase = inject(Supabase);
  private readonly bucket = 'product-images';

  async getAll(): Promise<Product[]> {
    const { data, error } = await this.supabase.client
      .from('products')
      .select('*, categories(name)')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return (data as Product[]) ?? [];
  }

  async getActive(): Promise<Product[]> {
    const { data, error } = await this.supabase.client
      .from('products')
      .select('*, categories(name)')
      .eq('is_active', true)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return (data as Product[]) ?? [];
  }

  async getById(id: string): Promise<Product | null> {
    const { data, error } = await this.supabase.client
      .from('products')
      .select('*, categories(name)')
      .eq('id', id)
      .single();

    if (error) throw error;
    return (data as Product) ?? null;
  }

  async uploadImage(file: File): Promise<string> {
    const cleanName = file.name.replace(/\s+/g, '-').toLowerCase();
    const filePath = `${Date.now()}-${cleanName}`;

    const { error: uploadError } = await this.supabase.client.storage
      .from(this.bucket)
      .upload(filePath, file, { upsert: false });

    if (uploadError) throw uploadError;

    const { data } = this.supabase.client.storage
      .from(this.bucket)
      .getPublicUrl(filePath);

    return data.publicUrl;
  }

  async create(payload: ProductPayload): Promise<Product> {
    const { data, error } = await this.supabase.client
      .from('products')
      .insert(payload)
      .select('*, categories(name)')
      .single();

    if (error) throw error;
    return data as Product;
  }

  async update(id: string, payload: Partial<ProductPayload>): Promise<Product> {
    const { data, error } = await this.supabase.client
      .from('products')
      .update(payload)
      .eq('id', id)
      .select('*, categories(name)')
      .single();

    if (error) throw error;
    return data as Product;
  }

  async delete(id: string): Promise<void> {
    const { error } = await this.supabase.client
      .from('products')
      .delete()
      .eq('id', id);

    if (error) throw error;
  }
}
