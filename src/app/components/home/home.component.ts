import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroSectionComponent } from './hero-section/hero-section.component';
import { AboutSectionComponent } from './about-section/about-section.component';
import { SkillsSectionComponent } from './skills-section/skills-section.component';
import { ProjectsSectionComponent } from './projects-section/projects-section.component';
import { ExperienceSectionComponent } from './experience-section/experience-section.component';
import { ContactSectionComponent } from './contact-section/contact-section.component';

@Component({
    selector: 'app-home',
    standalone: true,
    imports: [
        CommonModule,
        HeroSectionComponent,
        AboutSectionComponent,
        SkillsSectionComponent,
        ProjectsSectionComponent,
        ExperienceSectionComponent,
        ContactSectionComponent
    ],
    template: `
    <div class="home-container">
      <!-- Hero Section -->
      <section id="home" class="hero-section">
        <app-hero-section></app-hero-section>
      </section>

      <!-- About Section -->
      <section id="about" class="about-section">
        <app-about-section></app-about-section>
      </section>

      <!-- Skills Section -->
      <section id="skills" class="skills-section">
        <app-skills-section></app-skills-section>
      </section>

      <!-- Projects Section -->
      <section id="projects" class="projects-section">
        <app-projects-section></app-projects-section>
      </section>

      <!-- Experience Section -->
      <section id="experience" class="experience-section">
        <app-experience-section></app-experience-section>
      </section>

      <!-- Contact Section -->
      <section id="contact" class="contact-section">
        <app-contact-section></app-contact-section>
      </section>
    </div>
  `,
    styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  constructor() {}

  ngOnInit(): void {
    // Initialize AOS animations when component loads
    this.initializeAnimations();
  }

  private initializeAnimations(): void {
    // Add smooth scrolling for navigation links
    this.setupSmoothScrolling();
  }

  private setupSmoothScrolling(): void {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        if (targetId) {
          const targetElement = document.querySelector(targetId);
          if (targetElement) {
            targetElement.scrollIntoView({
              behavior: 'smooth',
              block: 'start'
            });
          }
        }
      });
    });
  }
}
