import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { Project, Experience, Skill, Hero, About, Contact, PortfolioData } from '../models/portfolio.models';

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  private darkModeSubject = new BehaviorSubject<boolean>(false);
  public darkMode$ = this.darkModeSubject.asObservable();

  constructor(private http: HttpClient) {
    // Load dark mode preference from localStorage
    const savedMode = localStorage.getItem('darkMode');
    if (savedMode !== null) {
      this.darkModeSubject.next(JSON.parse(savedMode));
    }
    // Apply saved theme mode on startup
    this.applyThemeForMode(this.darkModeSubject.value);
  }

  // Dark mode methods
  toggleDarkMode(): void {
    const currentMode = this.darkModeSubject.value;
    const newMode = !currentMode;
    this.darkModeSubject.next(newMode);
    localStorage.setItem('darkMode', JSON.stringify(newMode));
    this.applyThemeForMode(newMode);
  }

  isDarkMode(): boolean {
    return this.darkModeSubject.value;
  }

  public applyThemeForMode(isDark: boolean): void {
    const root = document.documentElement;
    if (isDark) {
      root.style.setProperty('--primary-color', '#FFD700');
      root.style.setProperty('--secondary-color', '#FFFFFF');
      root.style.setProperty('--background-color', '#0b0c2a');
      root.style.setProperty('--text-color', '#f7fafc');
      root.style.setProperty('--card-bg', '#0f113a');
      root.style.setProperty('--border-color', '#20244a');
    } else {
      root.style.setProperty('--primary-color', '#FFD700');
      root.style.setProperty('--secondary-color', '#FFFFFF');
      root.style.setProperty('--background-color', '#0b0c2a');
      root.style.setProperty('--text-color', '#e6e6e6');
      root.style.setProperty('--card-bg', '#0f113a');
      root.style.setProperty('--border-color', '#20244a');
    }
  }

  // Portfolio data methods
  getPortfolioData(): Observable<PortfolioData> {
    return this.http.get<PortfolioData>('assets/data/info.json');
  }

  getHeroData(): Observable<Hero> {
    return this.http
      .get<PortfolioData>('assets/data/info.json')
      .pipe(map((data) => data.hero));
  }

  getAboutData(): Observable<About> {
    return this.http
      .get<PortfolioData>('assets/data/info.json')
      .pipe(map((data) => data.about));
  }

  getSkillsData(): Observable<Skill[]> {
    return this.http
      .get<PortfolioData>('assets/data/info.json')
      .pipe(map((data) => data.skills));
  }

  getProjectsData(): Observable<Project[]> {
    return this.http
      .get<PortfolioData>('assets/data/info.json')
      .pipe(map((data) => data.projects));
  }

  getExperienceData(): Observable<Experience[]> {
    return this.http
      .get<PortfolioData>('assets/data/info.json')
      .pipe(map((data) => data.experience));
  }

  getContactData(): Observable<Contact> {
    return this.http
      .get<PortfolioData>('assets/data/info.json')
      .pipe(map((data) => data.contact));
  }
}
