import { CanDeactivateFn } from '@angular/router';
import { EditProduct } from '../pages/admin/edit-product/edit-product';

export const unsavedChangesGuard: CanDeactivateFn<EditProduct> = (component) => {
  return component.canLeave();
};