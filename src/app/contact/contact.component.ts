import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { HeaderComponent } from '../shared/header/header.component';

// TODO: replace these placeholders with your real details
const CONTACT = {
  address: 'Your street, City, Tamil Nadu, PIN code',
  phone: '+91 00000 00000',
  whatsapp: '910000000000', // country code + number, digits only
  email: 'hello@yourdomain.com',
  hours: 'Mon to Sat, 9:30 am to 6:30 pm'
};

// TODO: paste your Formspree (or similar) form address here to receive messages by email,
// for example 'https://formspree.io/f/xxxxxxxx'. While it is empty, the form opens the
// visitor's email app with the message filled in.
const FORM_ENDPOINT = '';

type FieldName = 'name' | 'email' | 'subject' | 'message';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatIconModule, HeaderComponent],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  private fb = inject(FormBuilder);

  contact = CONTACT;

  submitting = signal(false);
  successMessage = signal('');
  errorMessage = signal('');

  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(80)]],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', [Validators.required, Validators.maxLength(120)]],
    message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(2000)]]
  });

  get phoneHref(): string {
    return 'tel:' + this.contact.phone.replace(/[^\d+]/g, '');
  }

  get whatsappHref(): string {
    return 'https://wa.me/' + this.contact.whatsapp.replace(/\D/g, '');
  }

  invalid(name: FieldName): boolean {
    const control = this.form.controls[name];
    return control.invalid && (control.touched || control.dirty);
  }

  async onSubmit() {
    this.successMessage.set('');
    this.errorMessage.set('');

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    const value = this.form.getRawValue();

    try {
      if (FORM_ENDPOINT) {
        const response = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(value)
        });
        if (!response.ok) {
          throw new Error('Request failed');
        }
        this.successMessage.set('Thank you, your message was sent. We’ll get back to you soon.');
        this.form.reset();
      } else {
        const body = `${value.message}\n\nFrom: ${value.name} (${value.email})`;
        window.location.href =
          `mailto:${this.contact.email}` +
          `?subject=${encodeURIComponent(value.subject)}` +
          `&body=${encodeURIComponent(body)}`;
        this.successMessage.set('Your email app should open with the message ready to send.');
      }
    } catch {
      this.errorMessage.set('Sorry, the message could not be sent. Please try again, or call or email us directly.');
    } finally {
      this.submitting.set(false);
    }
  }
}
