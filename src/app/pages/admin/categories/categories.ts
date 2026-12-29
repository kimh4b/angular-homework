import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Category, CategoryService } from '../../../services/category';

@Component({
  selector: 'app-admin-categories',
  imports: [ReactiveFormsModule],
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly categoryService = inject(CategoryService);

  categories = signal<Category[]>([]);
  loading = signal(false);
  errorMessage = signal<string | null>(null);
  editingId = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    slug: ['', [Validators.required]],
  });

  ngOnInit() {
    this.loadCategories();
  }

  async loadCategories() {
    this.loading.set(true);
    this.errorMessage.set(null);

    try {
      const data = await this.categoryService.getAll();
      this.categories.set(data);
    } catch (err: any) {
      this.errorMessage.set(err?.message ?? 'Failed to load categories.');
    } finally {
      this.loading.set(false);
    }
  }

  async onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.errorMessage.set(null);

    const { name, slug } = this.form.getRawValue();
    const currentId = this.editingId();

    try {
      if (currentId) {
        await this.categoryService.update(currentId, name, slug);
      } else {
        await this.categoryService.create(name, slug);
      }
      this.cancelEdit();
      await this.loadCategories();
    } catch (err: any) {
      this.errorMessage.set(err?.message ?? 'Failed to save category.');
    } finally {
      this.loading.set(false);
    }
  }

  startEdit(cat: Category) {
    this.editingId.set(cat.id);
    this.form.patchValue({
      name: cat.name,
      slug: cat.slug,
    });
    this.errorMessage.set(null);
  }

  cancelEdit() {
    this.editingId.set(null);
    this.form.reset();
    this.errorMessage.set(null);
  }

  async onDelete(id: string) {
    if (!confirm('Delete this category?')) return;

    this.errorMessage.set(null);

    try {
      await this.categoryService.delete(id);
      if (this.editingId() === id) {
        this.cancelEdit();
      }
      this.categories.update((list) => list.filter((c) => c.id !== id));
    } catch (err: any) {
      this.errorMessage.set(err?.message ?? 'Failed to delete category.');
    }
  }

  onNameInput() {
    if (this.editingId()) return;
    const slug = this.form.controls.name.value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-');
    this.form.controls.slug.setValue(slug);
  }
}
