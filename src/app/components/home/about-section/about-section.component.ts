import { Component, OnInit, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../../services/portfolio.service';
import { About } from '../../../models/portfolio.models';
import { GsapAnimationsService } from '../../../services/gsap-animations.service';

@Component({
    selector: 'app-about-section',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './about-section.component.html',
    styleUrls: ['./about-section.component.scss']
})
export class AboutSectionComponent implements OnInit, AfterViewInit {
  @ViewChild('aboutContainer', { static: false }) aboutContainer!: ElementRef<HTMLElement>;
  @ViewChild('profileImage', { static: false }) profileImage!: ElementRef<HTMLElement>;
  
  aboutData: About | null = null;
  imageLoaded = false;

  constructor(
    private portfolioService: PortfolioService,
    private gsapAnimationsService: GsapAnimationsService
  ) {}

 ngOnInit(): void {
    this.loadAboutData();
  }

  ngAfterViewInit(): void {
    this.initAboutAnimations();
  }
 
  private loadAboutData(): void {
    this.portfolioService.getAboutData().subscribe(data => {
      this.aboutData = data;
    });
  }

  onImageLoad(event: Event): void {
    this.imageLoaded = true;
    const img = event.target as HTMLImageElement;
    img.classList.add('image-loaded');
    
    // Trigger floating elements animation after image loads
    setTimeout(() => {
      this.animateFloatingElements();
    }, 500);
  }

  private animateFloatingElements(): void {
    const floatingIcons = document.querySelectorAll('.floating-icon');
    floatingIcons.forEach((icon, index) => {
      setTimeout(() => {
        icon.classList.add('animate-in');
      }, index * 200);
    });
  }

  getFirstSentence(): string {
    if (this.aboutData?.longBio) {
      const firstSentence = this.aboutData.longBio.split('.')[0];
      return firstSentence || 'Full Stack Developer';
    }
    return 'Full Stack Developer';
  }

  hasHighlights(): boolean {
    return !!(this.aboutData?.highlights && this.aboutData.highlights.length > 0);
  }

  getHighlights(): string[] {
    return this.aboutData?.highlights || [];
  }

  getCoreSkills(): string[] {
    return [
      'Angular',
      'Node.js',
      'TypeScript',
      'MongoDB',
      'Express',
      'JavaScript',
      'HTML/CSS',
      'Git'
    ];
  }

  getSkillIcon(skill: string): string {
    const iconMap: { [key: string]: string } = {
      'Angular': 'fab fa-angular',
      'Node.js': 'fab fa-node-js',
      'TypeScript': 'fas fa-code',
      'MongoDB': 'fas fa-database',
      'Express': 'fas fa-server',
      'JavaScript': 'fab fa-js',
      'HTML/CSS': 'fab fa-html5',
      'Git': 'fab fa-git-alt'
    };
    
    return iconMap[skill] || 'fas fa-code';
  }

  private initAboutAnimations(): void {
    if (this.profileImage?.nativeElement) {
      this.gsapAnimationsService.initProfileImageAnimation(this.profileImage.nativeElement);
    }

    if (this.aboutContainer?.nativeElement) {
      this.gsapAnimationsService.initStaggeredTextReveal(this.aboutContainer.nativeElement, 0.15);
    }
  }
}
