import { Component } from '@angular/core';
import { Carousel } from './carousel/carousel';
import { ProductCard } from '../../products/product-card/product-card';

@Component({
  selector: 'app-home',
  imports: [Carousel, ProductCard],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  
}
