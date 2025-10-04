import { Component, OnInit, HostListener, OnDestroy, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../../services/portfolio.service';
import { Hero } from '../../../models/portfolio.models';
import { GsapAnimationsService } from '../../../services/gsap-animations.service';

@Component({
    selector: 'app-hero-section',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './hero-section.component.html',
    styleUrls: ['./hero-section.component.scss'],
    animations: [
      trigger('heroFadeIn', [
        transition(':enter', [
          query('.hero-badge, .hero-title, .hero-subtitle, .hero-description, .hero-actions', [
            style({ opacity: 0, transform: 'translateY(20px)' }),
            stagger(120, [
              animate('700ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
            ])
          ])
        ])
      ])
    ]
})
export class HeroSectionComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('heroTitle', { static: false }) heroTitle!: ElementRef<HTMLElement>;
  @ViewChild('heroContainer', { static: false }) heroContainer!: ElementRef<HTMLElement>;
  
  heroData: Hero | null = null;
  isScrolling = false;
  imageLoaded = false;
  isDarkMode = false;
  private resizeTimer: any = null;
  private mouseMoveRAF = 0;
  private lastMouseX = 0;
  private lastMouseY = 0;

  constructor(
    private portfolioService: PortfolioService,
    private gsapAnimationsService: GsapAnimationsService
  ) {}

  ngOnInit(): void {
    this.loadHeroData();
    this.subscribeToThemeChanges();
  }

  ngAfterViewInit(): void {
    this.initAdvancedAnimations();
  }

  @HostListener('window:scroll', ['$event'])
  onWindowScroll() {
    this.isScrolling = window.scrollY > 50;
  }

  private loadHeroData(): void {
    this.portfolioService.getHeroData().subscribe(data => {
      this.heroData = data;
    });
  }

  private initParticles(): void {
    // Programmatically create particles and blur orbs for performance and control
    const container = document.querySelector('.particles-container') as HTMLElement;
    if (!container) return;

    // Clear any previous particles
    container.innerHTML = '';

    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    // Particle counts tuned for performance
    const numParticles = Math.min(200, Math.floor((viewportWidth * viewportHeight) / 9000));
    const numOrbs = 4;

    // Create small particles (stars)
    for (let i = 0; i < numParticles; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';

      // Random position
      const top = Math.random() * 100;
      const left = Math.random() * 100;
      particle.style.top = `${top}%`;
      particle.style.left = `${left}%`;

      // Random size 1-3px
      const size = 1 + Math.random() * 2;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;

      // Random animation properties
      const speed = 18 + Math.random() * 12; // 18s - 30s
      const twinkle = 2.5 + Math.random() * 3.5; // 2.5s - 6s
      const dx = (Math.random() * 60 - 30) + 'px';
      const dy = (Math.random() * -80 - 20) + 'px';
      particle.style.setProperty('--speed', `${speed}s`);
      particle.style.setProperty('--twinkle', `${twinkle}s`);
      particle.style.setProperty('--dx', dx);
      particle.style.setProperty('--dy', dy);

      // Staggered delay
      particle.style.animationDelay = `${Math.random() * 5}s, ${Math.random() * 2}s`;

      container.appendChild(particle);
    }

    // Create blurred depth orbs
    for (let i = 0; i < numOrbs; i++) {
      const orb = document.createElement('div');
      orb.className = 'blur-orb';

      const size = 120 + Math.random() * 160; // 120 - 280px
      orb.style.width = `${size}px`;
      orb.style.height = `${size}px`;

      const top = Math.random() * 100;
      const left = Math.random() * 100;
      orb.style.top = `${top}%`;
      orb.style.left = `${left}%`;

      const ospeed = 50 + Math.random() * 40; // 50s - 90s
      const odx = (Math.random() * 80 - 40) + 'px';
      const ody = (Math.random() * -80 - 20) + 'px';
      orb.style.setProperty('--orb-speed', `${ospeed}s`);
      orb.style.setProperty('--odx', odx);
      orb.style.setProperty('--ody', ody);

      orb.style.animationDelay = `${Math.random() * 10}s`;

      container.appendChild(orb);
    }
  }

  @HostListener('window:resize')
  onWindowResize(): void {
    if (this.resizeTimer) {
      clearTimeout(this.resizeTimer);
    }
    this.resizeTimer = setTimeout(() => {
      this.initParticles();
    }, 250);
  }

  private initMouseParallax(): void {
    const container = document.querySelector('.particles-container') as HTMLElement;
    if (!container) return;

    const onMove = (e: MouseEvent) => {
      this.lastMouseX = (e.clientX / window.innerWidth - 0.5) * 16; // px shift
      this.lastMouseY = (e.clientY / window.innerHeight - 0.5) * 16;

      if (!this.mouseMoveRAF) {
        this.mouseMoveRAF = requestAnimationFrame(() => {
          container.style.setProperty('--mx', `${this.lastMouseX}px`);
          container.style.setProperty('--my', `${this.lastMouseY}px`);
          this.mouseMoveRAF = 0;
        });
      }
    };

    window.addEventListener('mousemove', onMove);
  }

  private initBackgroundShapes(): void {
    // Background shapes are not used in the new design; nothing to init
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
    const floatingElements = document.querySelectorAll('.floating-element');
    floatingElements.forEach((element, index) => {
      setTimeout(() => {
        element.classList.add('animate-in');
      }, index * 200);
    });
  }

  onButtonHover(event: Event): void {
    const button = event.target as HTMLElement;
    const ripple = button.querySelector('.btn-ripple') as HTMLElement;
    if (ripple) {
      ripple.style.animation = 'ripple 0.6s linear';
    }
  }

  onButtonLeave(event: Event): void {
    const button = event.target as HTMLElement;
    const ripple = button.querySelector('.btn-ripple') as HTMLElement;
    if (ripple) {
      ripple.style.animation = 'none';
    }
  }

  onStatHover(event: Event): void {
    const statItem = event.target as HTMLElement;
    const statIcon = statItem.querySelector('.stat-icon') as HTMLElement;
    const statNumber = statItem.querySelector('.stat-number') as HTMLElement;
    
    if (statIcon) {
      statIcon.style.transform = 'scale(1.2) rotate(10deg)';
    }
    if (statNumber) {
      statNumber.style.transform = 'scale(1.1)';
      statNumber.style.color = '#ffed4e';
    }
  }

  onStatLeave(event: Event): void {
    const statItem = event.target as HTMLElement;
    const statIcon = statItem.querySelector('.stat-icon') as HTMLElement;
    const statNumber = statItem.querySelector('.stat-number') as HTMLElement;
    
    if (statIcon) {
      statIcon.style.transform = 'scale(1) rotate(0deg)';
    }
    if (statNumber) {
      statNumber.style.transform = 'scale(1)';
      statNumber.style.color = '#ffd700';
    }
  }

  onTechClick(tech: string, event?: Event): void {
    console.log(`Technology clicked: ${tech}`);
    
    // Add click animation
    const clickedElement = event?.target as HTMLElement;
    if (clickedElement) {
      clickedElement.classList.add('tech-clicked');
      setTimeout(() => {
        clickedElement.classList.remove('tech-clicked');
      }, 300);
    }
    
    // You can add more functionality here like showing a modal or navigating to a specific section
  }

  onSocialHover(event: Event, platform: string): void {
    const socialLink = event.target as HTMLElement;
    const tooltip = socialLink.querySelector('.social-tooltip') as HTMLElement;
    const particles = socialLink.querySelector('.social-particles') as HTMLElement;
    
    if (tooltip) {
      tooltip.style.opacity = '1';
      tooltip.style.transform = 'translateY(-10px)';
    }
    
    if (particles) {
      particles.style.animation = 'socialParticles 0.8s ease-out';
    }
  }

  onSocialLeave(event: Event): void {
    const socialLink = event.target as HTMLElement;
    const tooltip = socialLink.querySelector('.social-tooltip') as HTMLElement;
    const particles = socialLink.querySelector('.social-particles') as HTMLElement;
    
    if (tooltip) {
      tooltip.style.opacity = '0';
      tooltip.style.transform = 'translateY(0)';
    }
    
    if (particles) {
      particles.style.animation = 'none';
    }
  }

  smoothScroll(targetId: string): void {
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  }

  private initAdvancedAnimations(): void {
    if (this.heroTitle?.nativeElement && this.heroData?.name) {
      this.gsapAnimationsService.initTypingEffect(
        this.heroTitle.nativeElement, 
        this.heroData.name, 
        80
      );
    }

    if (this.heroContainer?.nativeElement) {
      this.gsapAnimationsService.initStaggeredTextReveal(this.heroContainer.nativeElement, 0.15);
      this.gsapAnimationsService.initHoverEffects(this.heroContainer.nativeElement);
    }
  }

  private subscribeToThemeChanges(): void {
    this.portfolioService.darkMode$.subscribe(isDark => {
      this.isDarkMode = isDark;
    });
  }

  toggleTheme(): void {
    this.portfolioService.toggleDarkMode();
  }

  ngOnDestroy(): void {
    // GSAP animations are automatically cleaned up
  }
}
