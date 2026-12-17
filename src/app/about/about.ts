import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  values = [
    {
      title: 'Quality Checked',
      description:
        'Every product is carefully selected and inspected before it reaches your doorstep.',
    },
    {
      title: 'Fast Delivery',
      description:
        'Quick order processing and reliable shipping so you get your items when you need them.',
    },
    {
      title: 'Easy Support',
      description:
        'Have a question about an order? Our team responds quickly with real, helpful answers.',
    },
  ];

  stats = [
    { value: '10k+', label: 'Happy Customers' },
    { value: '500+', label: 'Products Curated' },
    { value: '24/7', label: 'Customer Support' },
    { value: '99%', label: 'On-Time Delivery' },
  ];
}
