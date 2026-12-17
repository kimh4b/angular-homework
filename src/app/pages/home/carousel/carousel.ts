import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-carousel',
  imports: [],
  templateUrl: './carousel.html',
  styleUrl: './carousel.css',
})
export class Carousel {
  slides = [
    { src: 'https://picsum.photos/id/1018/800/400', alt: 'Slide 1' },
    { src: 'https://picsum.photos/id/1015/800/400', alt: 'Slide 2' },
    { src: 'https://picsum.photos/id/1019/800/400', alt: 'Slide 3' },
  ];

  currentIndex = signal(0);

  moveSlide(step: number) {
    this.currentIndex.update(
      (index) => (index + step + this.slides.length) % this.slides.length
    );
  }

  goToSlide(index: number) {
    this.currentIndex.set(index);
  }
}
