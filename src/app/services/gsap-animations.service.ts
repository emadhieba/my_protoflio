import { Injectable, NgZone } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

@Injectable({
  providedIn: 'root'
})
export class GsapAnimationsService {
  private prefersReducedMotion = false;

  constructor(private ngZone: NgZone) {
    gsap.registerPlugin(ScrollTrigger);
    this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    // Listen for reduced motion preference changes
    window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', (e) => {
      this.prefersReducedMotion = e.matches;
      if (this.prefersReducedMotion) {
        this.disableAnimations();
      } else {
        this.enableAnimations();
      }
    });
  }

  // Typing effect with neon glow
  initTypingEffect(element: HTMLElement, text: string, speed: number = 100): void {
    if (this.prefersReducedMotion) {
      element.textContent = text;
      return;
    }

    element.textContent = '';
    const chars = text.split('');
    
    chars.forEach((char, index) => {
      const span = document.createElement('span');
      span.textContent = char;
      span.className = 'typing-char';
      element.appendChild(span);
      
      gsap.fromTo(span, 
        { 
          opacity: 0, 
          y: 20,
          textShadow: '0 0 0px currentColor'
        },
        { 
          opacity: 1, 
          y: 0,
          textShadow: '0 0 20px currentColor, 0 0 40px currentColor',
          duration: 0.1,
          delay: index * speed / 1000,
          ease: 'power2.out'
        }
      );
    });

    // Add pulsing shadow effect
    gsap.to(element, {
      textShadow: '0 0 30px currentColor, 0 0 60px currentColor',
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: 'power2.inOut'
    });
  }

  // Skills bars animation with glowing effect
  initSkillsAnimation(skillsContainer: HTMLElement): void {
    if (this.prefersReducedMotion) return;

    const skillBars = skillsContainer.querySelectorAll('.skill-bar');
    
    skillBars.forEach((bar, index) => {
      const progressBar = bar.querySelector('.skill-progress-fill') as HTMLElement;
      const percentage = progressBar.getAttribute('data-percentage');
      
      if (progressBar && percentage) {
        gsap.set(progressBar, { width: '0%' });
        
        ScrollTrigger.create({
          trigger: bar,
          start: 'top 80%',
          onEnter: () => {
            gsap.to(progressBar, {
              width: `${percentage}%`,
              duration: 1.5,
              ease: 'power2.out',
              delay: index * 0.2
            });
            
            // Add glowing effect
            gsap.to(progressBar, {
              boxShadow: '0 0 20px rgba(0, 255, 255, 0.6), 0 0 40px rgba(0, 255, 255, 0.3)',
              duration: 0.5,
              delay: index * 0.2 + 1.5
            });
          }
        });
      }
    });
  }

  // Profile image blur to sharp transition
  initProfileImageAnimation(imageElement: HTMLElement): void {
    if (this.prefersReducedMotion) return;

    gsap.set(imageElement, { filter: 'blur(10px)', scale: 0.8 });
    
    ScrollTrigger.create({
      trigger: imageElement,
      start: 'top 80%',
      onEnter: () => {
        gsap.to(imageElement, {
          filter: 'blur(0px)',
          scale: 1,
          duration: 1.2,
          ease: 'power2.out'
        });
      }
    });
  }

  // Project cards 3D flip animation
  initProjectCardsAnimation(projectsContainer: HTMLElement): void {
    if (this.prefersReducedMotion) return;

    const projectCards = projectsContainer.querySelectorAll('.project-card');
    
    projectCards.forEach((card, index) => {
      gsap.set(card, { 
        rotationY: 0,
        transformStyle: 'preserve-3d',
        perspective: '1000px'
      });
      
      // Staggered entrance animation
      ScrollTrigger.create({
        trigger: card,
        start: 'top 85%',
        onEnter: () => {
          gsap.fromTo(card, 
            { 
              opacity: 0, 
              y: 50, 
              rotationY: -15,
              scale: 0.9
            },
            { 
              opacity: 1, 
              y: 0, 
              rotationY: 0,
              scale: 1,
              duration: 0.8,
              delay: index * 0.1,
              ease: 'power2.out'
            }
          );
        }
      });

      // Hover effect
      card.addEventListener('mouseenter', () => {
        gsap.to(card, {
          rotationY: 5,
          scale: 1.02,
          duration: 0.3,
          ease: 'power2.out'
        });
      });

      card.addEventListener('mouseleave', () => {
        gsap.to(card, {
          rotationY: 0,
          scale: 1,
          duration: 0.3,
          ease: 'power2.out'
        });
      });
    });
  }

  // Ripple and halo hover effects
  initHoverEffects(container: HTMLElement): void {
    if (this.prefersReducedMotion) return;

    const buttons = container.querySelectorAll('button, .btn, .nav-link, .social-link');
    
    buttons.forEach(button => {
      // Create ripple element
      const ripple = document.createElement('div');
      ripple.className = 'ripple-effect';
      button.appendChild(ripple);
      
      // Create halo element
      const halo = document.createElement('div');
      halo.className = 'halo-effect';
      button.appendChild(halo);
      
      button.addEventListener('mouseenter', (e) => {
        const rect = button.getBoundingClientRect();
        const mouseEvent = e as MouseEvent;
        const x = mouseEvent.clientX - rect.left;
        const y = mouseEvent.clientY - rect.top;
        
        // Ripple effect
        gsap.set(ripple, { left: x, top: y });
        gsap.fromTo(ripple, 
          { scale: 0, opacity: 0.6 },
          { scale: 4, opacity: 0, duration: 0.6, ease: 'power2.out' }
        );
        
        // Halo effect
        gsap.to(halo, {
          scale: 1.2,
          opacity: 0.3,
          duration: 0.3,
          ease: 'power2.out'
        });
      });
      
      button.addEventListener('mouseleave', () => {
        gsap.to(halo, {
          scale: 1,
          opacity: 0,
          duration: 0.3,
          ease: 'power2.out'
        });
      });
    });
  }

  // Route transition animations
  initRouteTransitions(): void {
    if (this.prefersReducedMotion) return;

    // Fade out current route
    gsap.to('main', {
      opacity: 0,
      y: -20,
      duration: 0.3,
      ease: 'power2.inOut'
    });
  }

  // Staggered text reveal
  initStaggeredTextReveal(container: HTMLElement, stagger: number = 0.1): void {
    if (this.prefersReducedMotion) return;

    const textElements = container.querySelectorAll('p, h1, h2, h3, h4, h5, h6');
    
    gsap.fromTo(textElements,
      { 
        opacity: 0, 
        y: 30,
        filter: 'blur(5px)'
      },
      { 
        opacity: 1, 
        y: 0,
        filter: 'blur(0px)',
        duration: 0.8,
        stagger: stagger,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: container,
          start: 'top 80%'
        }
      }
    );
  }

  // Parallax scrolling effect
  initParallaxEffect(element: HTMLElement, speed: number = 0.5): void {
    if (this.prefersReducedMotion) return;

    gsap.to(element, {
      yPercent: -50 * speed,
      ease: 'none',
      scrollTrigger: {
        trigger: element,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    });
  }

  // Floating animation
  initFloatingAnimation(element: HTMLElement, distance: number = 20): void {
    if (this.prefersReducedMotion) return;

    gsap.to(element, {
      y: distance,
      duration: 2 + Math.random() * 2,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut'
    });
  }

  private disableAnimations(): void {
    gsap.globalTimeline.clear();
    ScrollTrigger.getAll().forEach(trigger => trigger.kill());
  }

  private enableAnimations(): void {
    // Reinitialize animations if needed
    ScrollTrigger.refresh();
  }

  // Cleanup method
  destroy(): void {
    ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    gsap.globalTimeline.clear();
  }
}
