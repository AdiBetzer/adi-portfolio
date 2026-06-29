import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  form = { name: '', email: '', subject: '', message: '' };
  submitted = signal(false);

  onSubmit() {
    // Wire up to your backend / Formspree / EmailJS here
    console.log('Form submitted', this.form);
    this.submitted.set(true);
  }
}
