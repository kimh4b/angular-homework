import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './layout/navbar/navbar';
import { FormsModule } from '@angular/forms';
import { ProductCard } from './products/product-card/product-card';
import { Footer } from './layout/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {

}
