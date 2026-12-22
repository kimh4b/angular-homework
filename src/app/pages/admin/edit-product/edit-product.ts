import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-edit-product',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-product.html',
})
export class EditProduct {
  private fb = inject(FormBuilder);

  form = this.fb.nonNullable.group({
    productName: ['iPhone 17 Pro', Validators.required],
  });

  canLeave(): boolean {
  if (this.form.dirty) {
    return confirm('You have unsaved changes. Are you sure you want to leave?');
  }

  return true;
}


}