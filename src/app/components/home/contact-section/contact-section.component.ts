import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PortfolioService } from '../../../services/portfolio.service';
import { Contact, ContactForm } from '../../../models/portfolio.models';

@Component({
    selector: 'app-contact-section',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <div class="contact-container">
      <div class="container">
        <div class="row">
          <!-- Section Header -->
          <div class="col-12 text-center mb-5" data-aos="fade-up">
            <div class="section-header">
              <h6 class="section-subtitle">Contact</h6>
              <h2 class="section-title">Get In Touch</h2>
              <div class="section-divider"></div>
            </div>
          </div>
        </div>

        <div class="row">
          <!-- Contact Information -->
          <div class="col-lg-4 mb-4 mb-lg-0" data-aos="fade-right" data-aos-delay="200">
            <div class="contact-info">
              <h4 class="contact-info-title">Let's Connect</h4>
              <p class="contact-info-text">
                I'm always interested in hearing about new opportunities and exciting projects. 
                Feel free to reach out if you'd like to collaborate or just want to say hello!
              </p>
              
              <div class="contact-details">
                <div class="contact-item" *ngIf="contactData?.email">
                  <div class="contact-icon">
                    <i class="fas fa-envelope"></i>
                  </div>
                  <div class="contact-text">
                    <h6>Email</h6>
                    <a [href]="'mailto:' + (contactData?.email || '')">{{ contactData?.email || '' }}</a>
                  </div>
                </div>
                
                <div class="contact-item" *ngIf="contactData?.phone">
                  <div class="contact-icon">
                    <i class="fas fa-phone"></i>
                  </div>
                  <div class="contact-text">
                    <h6>Phone</h6>
                    <a [href]="'tel:' + (contactData?.phone || '')">{{ contactData?.phone || '' }}</a>
                  </div>
                </div>
                
                <div class="contact-item" *ngIf="contactData?.address">
                  <div class="contact-icon">
                    <i class="fas fa-map-marker-alt"></i>
                  </div>
                  <div class="contact-text">
                    <h6>Location</h6>
                    <span>{{ contactData?.address || '' }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Contact Form -->
          <div class="col-lg-8" data-aos="fade-left" data-aos-delay="400">
            <div class="contact-form-container">
              <form class="contact-form" (ngSubmit)="onSubmit()" #contactForm="ngForm">
                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label for="name" class="form-label">Name *</label>
                    <input type="text" 
                           class="form-control" 
                           id="name" 
                           name="name"
                           [(ngModel)]="contactFormData.name"
                           required>
                  </div>
                  
                  <div class="col-md-6 mb-3">
                    <label for="email" class="form-label">Email *</label>
                    <input type="email" 
                           class="form-control" 
                           id="email" 
                           name="email"
                           [(ngModel)]="contactFormData.email"
                           required>
                  </div>
                </div>
                
                <div class="mb-3">
                  <label for="subject" class="form-label">Subject *</label>
                  <input type="text" 
                         class="form-control" 
                         id="subject" 
                         name="subject"
                         [(ngModel)]="contactFormData.subject"
                         required>
                </div>
                
                <div class="mb-3">
                  <label for="message" class="form-label">Message *</label>
                  <textarea class="form-control" 
                            id="message" 
                            name="message"
                            rows="5"
                            [(ngModel)]="contactFormData.message"
                            required></textarea>
                </div>
                
                <div class="text-end">
                  <button type="submit" 
                          class="btn btn-primary btn-lg"
                          [disabled]="isSubmitting">
                    <i class="fas fa-paper-plane me-2" *ngIf="!isSubmitting"></i>
                    <i class="fas fa-spinner fa-spin me-2" *ngIf="isSubmitting"></i>
                    {{ isSubmitting ? 'Sending...' : 'Send Message' }}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
    styleUrls: ['./contact-section.component.scss']
})
export class ContactSectionComponent implements OnInit {
  contactData: Contact | null = null;
  contactFormData: ContactForm = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };
  isSubmitting = false;

  constructor(private portfolioService: PortfolioService) {}

  ngOnInit(): void {
    this.loadContactData();
  }

  private loadContactData(): void {
    this.portfolioService.getContactData().subscribe(data => {
      this.contactData = data;
    });
  }

  onSubmit(): void {
    if (this.isSubmitting) return;
    
    this.isSubmitting = true;
    
    // Simulate form submission
    setTimeout(() => {
      console.log('Contact form submitted:', this.contactFormData);
      this.isSubmitting = false;
      
      // Reset form
      this.contactFormData = {
        name: '',
        email: '',
        subject: '',
        message: ''
      };
      
      // Show success message (you can implement a proper notification system)
      alert('Thank you for your message! I\'ll get back to you soon.');
    }, 2000);
  }
}
