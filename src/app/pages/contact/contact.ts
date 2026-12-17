import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
   name = '';
  email = '';
  message = '';
  submitted = signal(false);

  onSubmit() {
    if (!this.name || !this.email || !this.message) return;

    console.log({
      name: this.name,
      email: this.email,
      message: this.message,
    });

    this.submitted.set(true);
    this.name = '';
    this.email = '';
    this.message = '';
  }
}
