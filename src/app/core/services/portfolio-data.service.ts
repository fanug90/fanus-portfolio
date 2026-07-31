import { Injectable, signal } from '@angular/core';
import {
  Certification,
  Experience,
  Profile,
  Project,
  SkillCategory,
  SocialLink,
  TimelineItem,
} from '../../models/portfolio.models';

const profile: Profile = {
  name: 'Fanus Ghawaria',
  role: 'Full Stack Software Engineer',
  location: 'Remote / Addis Ababa, Ethiopia',
  email: 'Fanusg90@gmail.com',
  introduction:
    'I design and build reliable full-stack systems with a focus on clean architecture, scalable APIs, and polished product experiences.',
  resumeUrl: '/assets/placeholders/resume-placeholder.txt',
  profileImageUrl: '/assets/placeholders/profile_image.png',
};

const socialLinks: readonly SocialLink[] = [
  { label: 'GitHub', url: 'https://github.com/fanug90', kind: 'github' },
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/fanus-gebrehawaria-65716027a',
    kind: 'linkedin',
  },
  { label: 'Email', url: 'mailto:Fanusg90@gmail.com', kind: 'email' },
];

// const aboutTimeline: readonly TimelineItem[] = [
//   {
//     label: 'Foundation',
//     title: 'Spring Boot & backend architecture',
//   },
//   {
//     label: 'Specialization',
//     title: 'Angular front-to-back ownership',
//   },

//   {
//     label: 'Leadership',
//     title: 'Full-stack architecture & mentorship',
//   },
// ];

const skills: readonly SkillCategory[] = [
  {
    title: 'Angular',
    summary: 'Typed, reactive, high-performance frontend applications.',
    skills: [
      'Angular',
      'TypeScript',
      'RxJS',
      'Signals',
      'Standalone Components',
      'Angular Router',
      'Reactive Forms',
      'NgRx',
    ],
    featured: true,
  },
  {
    title: 'Spring Boot',
    summary: 'Production-grade Java services and API design.',
    skills: [
      'Java',
      'Spring Boot',
      'Spring MVC',
      'Spring Data JPA',
      'Spring Security',
      'Spring Cloud',
      'Hibernate',
      'REST APIs',
    ],
    featured: true,
  },
  {
    title: 'Databases',
    summary: 'Data models that support product and reporting needs.',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'],
  },
  {
    title: 'Cloud & DevOps',
    summary: 'Reliable delivery and repeatable environments.',
    skills: ['Docker', 'Kubernetes', 'AWS', 'GitHub Actions', 'CI/CD'],
  },
  {
    title: 'Architecture',
    summary: 'Maintainable systems designed for change.',
    skills: ['DDD', 'Clean Architecture', 'SOLID', 'Microservices', 'Event Driven Design'],
  },
  {
    title: 'Testing & Tooling',
    summary: 'Engineering discipline behind every feature shipped.',
    skills: ['JUnit', 'Mockito', 'Jasmine & Karma', 'TDD', 'Git', 'Postman'],
  },
];

const experiences: readonly Experience[] = [
  {
    company: 'Company Name',
    position: 'Senior Full Stack Software Engineer',
    duration: '2024 - Present',
    responsibilities: [
      'Own end-to-end delivery of customer-facing features across Angular, Spring Boot, and PostgreSQL.',
      'Shape service boundaries, API contracts, and deployment workflows for growing product teams.',
      'Improve reliability through testing strategy, observability, and thoughtful code review practices.',
    ],
    technologies: ['Angular', 'TypeScript', 'Java', 'Spring Boot', 'PostgreSQL', 'Docker'],
  },
  {
    company: 'Previous Company',
    position: 'Full Stack Developer',
    duration: '2021 - 2024',
    responsibilities: [
      'Built secure REST APIs and internal tools used by operations and support teams.',
      'Refactored legacy UI flows into reusable Angular components and typed domain services.',
      'Automated CI checks and deployment steps with GitHub Actions.',
    ],
    technologies: ['Angular', 'RxJS', 'Java', 'MySQL', 'Redis', 'GitHub Actions'],
  },
  {
    company: 'Early Stage Product Team',
    position: 'Software Engineer',
    duration: '2019 - 2021',
    responsibilities: [
      'Delivered MVP features quickly while keeping domain logic isolated and testable.',
      'Partnered with stakeholders to translate ambiguous workflows into reliable software.',
      'Documented APIs, operational runbooks, and database decisions for future maintainers.',
    ],
    technologies: ['Spring Boot', 'MongoDB', 'REST', 'SCSS', 'Docker'],
  },
];

const projects: readonly Project[] = [
  {
    slug: 'commerce-platform',
    title: 'Commerce Operations Platform',
    description:
      'A full-stack operations suite for order management, inventory workflows, and staff-level reporting.',
    screenshotUrl: '/assets/placeholders/project-commerce.svg',
    githubUrl: 'https://github.com/your-username/commerce-platform',
    liveUrl: 'https://example.com',
    techStack: ['Angular', 'Spring Boot', 'PostgreSQL', 'Redis', 'Docker'],
    architectureHighlights: ['Modular monolith', 'CQRS read models', 'Role-based access control'],
    overview:
      'A portfolio-ready enterprise application showing how product workflows, backend services, and operational dashboards can work together without sacrificing maintainability.',
    problem:
      'Operations teams often move between disconnected spreadsheets, admin panels, and support tools, which creates duplicate work and limited visibility.',
    solution:
      'The platform centralizes inventory, order status, staff permissions, and audit history behind a clean API and a focused Angular interface.',
    features: [
      'Order queue with status filtering and bulk actions.',
      'Inventory alerts backed by Redis-cached stock checks.',
      'Admin permissions with scoped access for support and managers.',
      'Audit timeline for operational accountability.',
    ],
    challenges: [
      'Keeping write models simple while supporting rich dashboard queries.',
      'Designing reusable UI states for dense operational screens.',
      'Balancing optimistic UI updates with audit-safe backend behavior.',
    ],
    lessons: [
      'Domain language is the best guide for module boundaries.',
      'Operational tools need boring reliability more than visual novelty.',
      'A small design system pays for itself quickly in dashboard products.',
    ],
    apiNotes: [
      'REST endpoints grouped by bounded context.',
      'Pagination, filtering, and validation handled consistently through shared contracts.',
      'JWT-based authentication placeholder ready for real identity integration.',
    ],
    databaseNotes: [
      'PostgreSQL schema organized around orders, inventory events, users, and audit records.',
      'Indexes planned for order status, updated date, and SKU lookup paths.',
    ],
    gallery: [
      '/assets/placeholders/project-commerce.svg',
      '/assets/placeholders/project-api.svg',
      '/assets/placeholders/project-data.svg',
    ],
  },
  {
    slug: 'developer-insights',
    title: 'Developer Insights Dashboard',
    description:
      'A metrics dashboard that turns repository, deployment, and incident signals into useful engineering insights.',
    screenshotUrl: '/assets/placeholders/project-insights.svg',
    githubUrl: 'https://github.com/your-username/developer-insights',
    liveUrl: 'https://example.com',
    techStack: ['Angular', 'GraphQL', 'Spring Boot', 'MongoDB', 'GitHub Actions'],
    architectureHighlights: ['GraphQL gateway', 'Event ingestion', 'Dashboard composition'],
    overview:
      'A focused analytics application built for engineering managers who need context without vanity metrics.',
    problem:
      'Engineering data is scattered across repositories, issue trackers, CI systems, and incident reports.',
    solution:
      'The dashboard normalizes delivery events and presents trends through calm, scannable Angular views.',
    features: [
      'Team-level delivery health summaries.',
      'Repository activity and deployment frequency views.',
      'Incident review timeline with linked follow-up actions.',
      'Configurable GraphQL queries for dashboard modules.',
    ],
    challenges: [
      'Avoiding misleading metrics while still making trends visible.',
      'Modeling ingestion events that arrive late or out of order.',
      'Keeping chart-heavy pages fast on mid-range devices.',
    ],
    lessons: [
      'Good analytics products make uncertainty explicit.',
      'GraphQL works well when dashboard modules need different data shapes.',
      'Performance budgets matter early for data-heavy interfaces.',
    ],
    apiNotes: [
      'GraphQL schema separates repository, deployment, and incident domains.',
      'Background ingestion placeholder can be connected to provider webhooks.',
    ],
    databaseNotes: [
      'MongoDB document collections store normalized events and dashboard snapshots.',
      'Redis-ready cache layer planned for expensive aggregate queries.',
    ],
    gallery: [
      '/assets/placeholders/project-insights.svg',
      '/assets/placeholders/project-api.svg',
      '/assets/placeholders/project-data.svg',
    ],
  },
  {
    slug: 'learning-api',
    title: 'Learning Management API',
    description:
      'A backend-centered project for course catalogs, enrollments, progress tracking, and assessment workflows.',
    screenshotUrl: '/assets/placeholders/project-learning.svg',
    githubUrl: 'https://github.com/your-username/learning-api',
    liveUrl: 'https://example.com',
    techStack: ['Java', 'Spring Boot', 'MySQL', 'Docker', 'TDD'],
    architectureHighlights: ['Clean Architecture', 'DDD aggregates', 'Contract tests'],
    overview:
      'A backend portfolio project designed to demonstrate thoughtful API design, domain modeling, and testability.',
    problem:
      'Learning systems need reliable enrollment, progress, and assessment rules that remain understandable as features grow.',
    solution:
      'The API isolates domain rules from delivery concerns and exposes documented REST contracts for a future Angular client.',
    features: [
      'Course catalog and enrollment flows.',
      'Progress tracking by module and learner.',
      'Assessment scoring placeholder with validation rules.',
      'Dockerized local development environment.',
    ],
    challenges: [
      'Preserving clean boundaries while still shipping practical endpoints.',
      'Designing aggregates that do not leak persistence concerns.',
      'Testing business rules without brittle integration tests everywhere.',
    ],
    lessons: [
      'Architecture is most useful when it clarifies everyday changes.',
      'Contract examples make APIs easier to review and consume.',
      'TDD is strongest around domain rules with real consequences.',
    ],
    apiNotes: [
      'REST resources for courses, enrollments, learners, and progress.',
      'Validation errors shaped for predictable frontend handling.',
    ],
    databaseNotes: [
      'MySQL schema placeholder includes learners, courses, modules, enrollments, and assessment attempts.',
      'Foreign key strategy favors explicit relationships over hidden cascade behavior.',
    ],
    gallery: [
      '/assets/placeholders/project-learning.svg',
      '/assets/placeholders/project-api.svg',
      '/assets/placeholders/project-data.svg',
    ],
  },
];

const certifications: readonly Certification[] = [
  {
    title: ' Java SpringFramework 6 with SpringBoot 3',
    Issuer: 'Udemy',
    year: '2024',
    credentialUrl: 'https://www.udemy.com/certificate/UC-0e3f1c5b-7d4e-4a2f-a9b6-8c1e5f3e2d1a/',
  },
  {
    title: 'Android Fundamentals for Developers',
    Issuer: 'Udacity',
    year: '2025',
    credentialUrl: 'https://example.com',
  },
  {
    title: 'Programming Fundamentals',
    Issuer: 'Udacity',
    year: '2024',
    credentialUrl: 'https://example.com',
  },
];

@Injectable({ providedIn: 'root' })
export class PortfolioDataService {
  readonly profile = signal(profile);
  readonly socialLinks = signal(socialLinks);
  // readonly aboutTimeline = signal(aboutTimeline);
  readonly skills = signal(skills);
  readonly experiences = signal(experiences);
  readonly projects = signal(projects);
  readonly certifications = signal(certifications);
}
