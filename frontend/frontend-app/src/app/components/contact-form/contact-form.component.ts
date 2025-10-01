import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-contact-form',
  templateUrl: './contact-form.component.html',
  styleUrls: ['./contact-form.component.css'],
  standalone : false
})
export class ContactFormComponent {
  contactForm: FormGroup;
  successMessage: string = '';

  constructor(private fb: FormBuilder, private apiService: ApiService) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      message: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.contactForm.valid) {
      this.apiService.submitContact(this.contactForm.value).subscribe({
        next: () => {
          this.successMessage = 'Message sent successfully!';
          this.contactForm.reset();
        },
        error: (err) => {
          console.error('Error submitting contact form', err);
        }
      });
    }
  }
}
