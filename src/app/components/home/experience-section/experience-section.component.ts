import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../../services/portfolio.service';
import { Experience } from '../../../models/portfolio.models';

@Component({
    selector: 'app-experience-section',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="experience-container">
      <div class="container">
        <div class="row">
          <!-- Section Header -->
          <div class="col-12 text-center mb-5" data-aos="fade-up">
            <div class="section-header">
              <h6 class="section-subtitle">Experience</h6>
              <h2 class="section-title">Work History</h2>
              <div class="section-divider"></div>
            </div>
          </div>
        </div>

        <div class="row" *ngIf="experienceData && experienceData.length > 0; else noExperience">
          <div class="col-12">
            <div class="timeline">
              <div class="timeline-item" 
                   *ngFor="let exp of experienceData; let i = index"
                   [attr.data-aos]="'fade-up'" 
                   [attr.data-aos-delay]="(i * 200).toString()">
                <div class="timeline-marker"></div>
                <div class="timeline-content">
                  <div class="timeline-header">
                    <h4 class="position-title">{{ exp.position }}</h4>
                    <h5 class="company-name">{{ exp.company }}</h5>
                    <div class="timeline-date">
                      {{ exp.startDate }} - {{ exp.endDate }}
                    </div>
                  </div>
                  <div class="timeline-body">
                    <p class="position-description">{{ exp.details }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <ng-template #noExperience>
          <div class="row">
            <div class="col-12 text-center" data-aos="fade-up">
              <div class="no-experience">
                <i class="fas fa-briefcase fa-3x mb-3 text-muted"></i>
                <h4 class="text-muted">Experience Coming Soon</h4>
                <p class="text-muted">I'm building my professional experience. Check back for updates!</p>
              </div>
            </div>
          </div>
        </ng-template>
      </div>
    </div>
  `,
    styleUrls: ['./experience-section.component.scss']
})
export class ExperienceSectionComponent implements OnInit {
  experienceData: Experience[] = [];

  constructor(private portfolioService: PortfolioService) {}

  ngOnInit(): void {
    this.loadExperienceData();
  }

  private loadExperienceData(): void {
    this.portfolioService.getExperienceData().subscribe(data => {
      this.experienceData = data;
    });
  }
}
