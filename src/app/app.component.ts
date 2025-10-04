import { Component, OnInit, HostListener, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from './services/portfolio.service';
import { PortfolioData } from './models/portfolio.models';
import { HomeComponent } from './components/home/home.component';
import { ParticleBackgroundService } from './services/particle-background.service';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [CommonModule, HomeComponent],
    template: `
    <div class="site-background" aria-hidden="true">
      <div class="site-particles-container"></div>
    </div>
    <div class="app-container">
      <!-- Navigation -->
      <nav class="navbar navbar-expand-lg fixed-top" [ngClass]="{'scrolled': isScrolled}">
        <div class="container">
          <a class="navbar-brand" href="#home">
            <span class="brand-text">Emad Heiba</span>
          </a>
          
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span class="navbar-toggler-icon"></span>
          </button>
          
          <div class="collapse navbar-collapse" id="navbarNav">
            <ul class="navbar-nav ms-auto">
              <li class="nav-item">
                <a class="nav-link" href="#home">Home</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="#about">About</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="#skills">Skills</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="#projects">Projects</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="#experience">Experience</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="#contact">Contact</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <!-- Main Content -->
      <main>
        <app-home></app-home>
      </main>

      <!-- Footer -->
      <footer class="footer">
        <div class="container">
          <div class="row">
            <div class="col-md-6">
              <p>&copy; 2024 Emad Heiba. All rights reserved.</p>
            </div>
            <div class="col-md-6 text-end">
              <div class="social-links">
                <a href="https://github.com/emadhieba" target="_blank" class="social-link">
                  <i class="fab fa-github"></i>
                </a>
                <a href="https://www.linkedin.com/in/emadheiba975/" target="_blank" class="social-link">
                  <i class="fab fa-linkedin"></i>
                </a>
                <a href="mailto:emadheba975@gmail.com" class="social-link">
                  <i class="fas fa-envelope"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  `,
    styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, OnDestroy {
  portfolioData: PortfolioData | null = null;
  isScrolled = false;
  private resizeTimer: any = null;
  private siteMouseRAF = 0;
  private siteMouseX = 0;
  private siteMouseY = 0;

  constructor(
    private portfolioService: PortfolioService,
    private particleBackgroundService: ParticleBackgroundService
  ) {}

  ngOnInit(): void {
    this.loadPortfolioData();
    this.setupScrollListener();
    this.init3DParticleBackground();
  }

  private loadPortfolioData(): void {
    this.portfolioService.getPortfolioData().subscribe((data: PortfolioData) => {
      this.portfolioData = data;
      this.applyTheme(data.theme);
      // Ensure dark mode is applied if saved preference exists
      this.portfolioService.applyThemeForMode(this.portfolioService.isDarkMode());
    });
  }

  private applyTheme(theme: PortfolioData['theme']): void {
    document.documentElement.style.setProperty('--primary-color', theme.primaryColor);
    document.documentElement.style.setProperty('--secondary-color', theme.secondaryColor);
    document.documentElement.style.setProperty('--background-color', theme.background);
    document.documentElement.style.setProperty('--font-family', theme.fontFamily);
  }

  private setupScrollListener(): void {
    window.addEventListener('scroll', () => {
      this.isScrolled = window.scrollY > 50;
    });
  }

  private init3DParticleBackground(): void {
    const container = document.querySelector('.site-particles-container') as HTMLElement;
    if (container) {
      this.particleBackgroundService.init(container);
    }
  }

  @HostListener('window:resize')
  onWindowResize() {
    if (this.resizeTimer) {
      clearTimeout(this.resizeTimer);
    }
    this.resizeTimer = setTimeout(() => this.init3DParticleBackground(), 250);
  }

  ngOnDestroy(): void {
    this.particleBackgroundService.destroy();
  }
}
