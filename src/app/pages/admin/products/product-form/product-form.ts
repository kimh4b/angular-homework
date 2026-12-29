import { Component, OnInit, inject, input, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Products as ProductService } from '../../../../services/products';
import { Category, CategoryService } from '../../../../services/category';

@Component({
  selector: 'app-product-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
})
export class ProductForm implements OnInit {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly productService = inject(ProductService);
  private readonly categoryService = inject(CategoryService);
  private readonly router = inject(Router);

  productId = input<string | null>(null);
  submitLabel = input('Save Product');

  readonly categories = signal<Category[]>([]);
  readonly loading = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly selectedFile = signal<File | null>(null);
  readonly previewUrl = signal<string | null>(null);
  readonly existingImageUrl = signal<string | null>(null);

  readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    category_id: [''],
    description: [''],
    price: [0, [Validators.required, Validators.min(0)]],
    stock_quantity: [0, [Validators.required, Validators.min(0)]],
  });

  async ngOnInit() {
    this.loading.set(true);
    this.errorMessage.set(null);

    try {
      const categories = await this.categoryService.getAll();
      this.categories.set(categories);

      const id = this.productId();
      if (id) {
        const product = await this.productService.getById(id);
        if (product) {
          this.existingImageUrl.set(product.image_url);
          this.previewUrl.set(product.image_url);
          this.form.patchValue({
            name: product.name,
            category_id: product.category_id ?? '',
            description: product.description ?? '',
            price: product.price,
            stock_quantity: product.stock_quantity,
          });
        }
      }
    } catch (err: any) {
      this.errorMessage.set(err?.message ?? 'Failed to load form data.');
    } finally {
      this.loading.set(false);
    }
  }

  onFileSelected(event: Event) {
    const inputEl = event.target as HTMLInputElement;
    const file = inputEl.files?.[0] ?? null;

    if (!file) return;

    this.selectedFile.set(file);
    this.previewUrl.set(URL.createObjectURL(file));
  }

  async onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.errorMessage.set(null);

    try {
      let imageUrl = this.existingImageUrl();
      const file = this.selectedFile();

      if (file) {
        imageUrl = await this.productService.uploadImage(file);
      }

      const raw = this.form.getRawValue();
      const payload = {
        name: raw.name,
        category_id: raw.category_id || null,
        description: raw.description || null,
        price: Number(raw.price),
        stock_quantity: Number(raw.stock_quantity),
        image_url: imageUrl,
      };

      const id = this.productId();
      if (id) {
        await this.productService.update(id, payload);
      } else {
        await this.productService.create(payload);
      }

      await this.router.navigate(['/admin/products']);
    } catch (err: any) {
      this.errorMessage.set(err?.message ?? 'Failed to save product.');
    } finally {
      this.loading.set(false);
    }
  }
}
