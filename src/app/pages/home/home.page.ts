import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AboutComponent } from '../../features/about/about.component';
import { CertificationsComponent } from '../../features/certifications/certifications.component';
import { ContactComponent } from '../../features/contact/contact.component';
import { ExperienceComponent } from '../../features/experience/experience.component';
import { HeroComponent } from '../../features/hero/hero.component';
import { ProjectsComponent } from '../../features/projects/projects.component';
import { SkillsComponent } from '../../features/skills/skills.component';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-home-page',
  imports: [
    HeroComponent,
    AboutComponent,
    SkillsComponent,
    ExperienceComponent,
    ProjectsComponent,
    CertificationsComponent,
    ContactComponent,
  ],
  templateUrl: './home.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent {
  private readonly seo = inject(SeoService);

  constructor() {
    this.seo.update({
      title: 'Your Name | Full Stack Software Engineer',
      description:
        'Premium full-stack software engineer portfolio built with Angular, TypeScript, Spring Boot, clean architecture, and scalable product systems.',
    });
  }
}
