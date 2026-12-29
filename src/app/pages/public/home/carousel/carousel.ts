import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

interface SaleSlide {
  src: string;
  alt: string;
  badge: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
}

@Component({
  selector: 'app-carousel',
  imports: [RouterLink],
  templateUrl: './carousel.html',
  styleUrl: './carousel.css',
})
export class Carousel {
  slides: SaleSlide[] = [
    {
      src: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1600&h=500&q=80',
      alt: 'Mega Sale Up to 50% Off',
      badge: 'LIMITED TIME OFFER',
      title: 'Mega Sale — Up to 50% Off',
      subtitle: 'Shop top deals across all categories while supplies last.',
      ctaText: 'Shop Now',
      ctaLink: '/product-list',
    },
    {
      src: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&h=500&q=80',
      alt: 'New Season Fashion Sale',
      badge: 'NEW SEASON',
      title: 'Flash Fashion Deals — Save 30%',
      subtitle: 'Fresh arrivals and bestselling styles at unbeatable prices.',
      ctaText: 'Explore Collection',
      ctaLink: '/product-list',
    },
  ];

  currentIndex = signal(0);

  moveSlide(step: number) {
    this.currentIndex.update(
      (index) => (index + step + this.slides.length) % this.slides.length,
    );
  }

  goToSlide(index: number) {
    this.currentIndex.set(index);
  }
}
