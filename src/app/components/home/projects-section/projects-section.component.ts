import { Component, OnInit, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../../services/portfolio.service';
import { Project } from '../../../models/portfolio.models';
import { GsapAnimationsService } from '../../../services/gsap-animations.service';

@Component({
    selector: 'app-projects-section',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './projects-section.component.html',
    styleUrls: ['./projects-section.component.scss']
})
export class ProjectsSectionComponent implements OnInit, AfterViewInit {
  @ViewChild('projectsContainer', { static: false }) projectsContainer!: ElementRef<HTMLElement>;
  
  projectsData: Project[] = [];

  constructor(
    private portfolioService: PortfolioService,
    private gsapAnimationsService: GsapAnimationsService
  ) {}

  ngOnInit(): void {
    this.loadProjectsData();
  }

  ngAfterViewInit(): void {
    this.initProjectsAnimations();
  }

  private loadProjectsData(): void {
    this.portfolioService.getProjectsData().subscribe(data => {
      this.projectsData = data;
    });
  }

  // Project card hover effects
  onProjectHover(event: Event): void {
    const card = event.currentTarget as HTMLElement;
    card.style.transform = 'translateY(-10px) scale(1.02)';
    card.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
  }

  onProjectLeave(event: Event): void {
    const card = event.currentTarget as HTMLElement;
    card.style.transform = 'translateY(0) scale(1)';
    card.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
  }

  // Button hover effects
  onButtonHover(event: Event): void {
    const button = event.currentTarget as HTMLElement;
    button.style.transform = 'scale(1.05)';
    button.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
  }

  onButtonLeave(event: Event): void {
    const button = event.currentTarget as HTMLElement;
    button.style.transform = 'scale(1)';
    button.style.boxShadow = 'none';
  }

  // Title hover effects
  onTitleHover(event: Event): void {
    const title = event.currentTarget as HTMLElement;
    title.style.color = getComputedStyle(document.documentElement)
      .getPropertyValue('--primary-color') || '#667eea';
    title.style.transform = 'scale(1.02)';
  }

  onTitleLeave(event: Event): void {
    const title = event.currentTarget as HTMLElement;
    title.style.color = '';
    title.style.transform = 'scale(1)';
  }

  // Tag hover effects
  onTagHover(event: Event): void {
    const tag = event.currentTarget as HTMLElement;
    tag.style.transform = 'scale(1.1)';
    tag.style.backgroundColor = getComputedStyle(document.documentElement)
      .getPropertyValue('--primary-color') || '#667eea';
    tag.style.color = 'white';
  }

  onTagLeave(event: Event): void {
    const tag = event.currentTarget as HTMLElement;
    tag.style.transform = 'scale(1)';
    tag.style.backgroundColor = '';
    tag.style.color = '';
  }

  // Image load effect
  onImageLoad(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.style.opacity = '0';
    img.style.transform = 'scale(0.8)';
    
    setTimeout(() => {
      img.style.transition = 'all 0.5s ease-out';
      img.style.opacity = '1';
      img.style.transform = 'scale(1)';
    }, 100);
  }

  // Project click handler
  onProjectClick(project: Project): void {
    const url = project.links?.live || project.links?.repo;
    if (!url) return;
    // Prefer opening in new tab for better UX
    window.open(url, '_blank', 'noopener');
  }

  // Keyboard accessibility: activate on Enter/Space
  onProjectKeydown(event: KeyboardEvent, project: Project): void {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.onProjectClick(project);
    }
  }

  private initProjectsAnimations(): void {
    if (this.projectsContainer?.nativeElement) {
      this.gsapAnimationsService.initProjectCardsAnimation(this.projectsContainer.nativeElement);
      this.gsapAnimationsService.initHoverEffects(this.projectsContainer.nativeElement);
    }
  }
}
