export interface Site {
  title: string;
  description: string;
  url: string;
  lang: string;
}

export interface Theme {
  primaryColor: string;
  secondaryColor: string;
  background: string;
  fontFamily: string;
  heroBackgroundImage: string;
  enableParticles: boolean;
}

export interface Assets {
  css: string[];
  js: string[];
  imagesPath: string;
}

export interface CTA {
  label: string;
  url: string;
}

export interface Social {
  github: string;
  linkedin: string;
  email: string;
}

export interface Hero {
  name: string;
  role: string;
  shortBio: string;
  cta: CTA;
  social: Social;
}

export interface About {
  profileImage: string;
  longBio: string;
  highlights: string[];
}

export interface Skill {
  name: string;
  level: number;
}

export interface ProjectLinks {
  repo?: string;
  live?: string;
}

export interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  links: ProjectLinks;
}

export interface Experience {
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  details: string;
}

export interface Education {
  institution: string;
  degree: string;
  startDate: string;
  endDate: string;
  grade: string;
}

export interface Contact {
  email: string;
  phone: string;
  address: string;
  contactFormEndpoint: string;
}

export interface Analytics {
  enabled: boolean;
  trackingId: string;
}

export interface Settings {
  showBlog: boolean;
  analytics: Analytics;
}

export interface PortfolioData {
  site: Site;
  theme: Theme;
  assets: Assets;
  hero: Hero;
  about: About;
  skills: Skill[];
  projects: Project[];
  experience: Experience[];
  education: Education[];
  testimonials: any[];
  contact: Contact;
  settings: Settings;
}

export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}
