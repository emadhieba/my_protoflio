import { Component, OnInit, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../../services/portfolio.service';
import { Skill } from '../../../models/portfolio.models';
import { GsapAnimationsService } from '../../../services/gsap-animations.service';

@Component({
    selector: 'app-skills-section',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './skills-section.component.html',
    styleUrls: ['./skills-section.component.scss']
})
export class SkillsSectionComponent implements OnInit, AfterViewInit {
  @ViewChild('skillsContainer', { static: false }) skillsContainer!: ElementRef<HTMLElement>;
  
  skillsData: Skill[] = [];

  constructor(
    private portfolioService: PortfolioService,
    private gsapAnimationsService: GsapAnimationsService
  ) {}

  ngOnInit(): void {
    this.loadSkillsData();
  }

  ngAfterViewInit(): void {
    this.initSkillsAnimations();
  }

  private loadSkillsData(): void {
    this.portfolioService.getSkillsData().subscribe(data => {
      this.skillsData = data;
    });
  }

  private initSkillsAnimations(): void {
    if (this.skillsContainer?.nativeElement) {
      this.gsapAnimationsService.initSkillsAnimation(this.skillsContainer.nativeElement);
    }
  }
}
