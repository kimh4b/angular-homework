import { Component, inject } from '@angular/core';
import { Products as productService} from '../../../services/products';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-products',
  imports: [RouterLink],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  private productsService = inject(productService);

  products = this.productsService.products;

  deleteProduct(id: string){
    this.productsService.deleteProduct(id);
  }

}
