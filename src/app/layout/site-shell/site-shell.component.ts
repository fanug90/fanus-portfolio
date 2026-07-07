import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { SocialLinksComponent } from '../../shared/components/social-links/social-links.component';

interface NavItem {
  readonly label: string;
  readonly fragment: string;
}

@Component({
  selector: 'app-site-shell',
  imports: [RouterOutlet, RouterLink, SocialLinksComponent],
  templateUrl: './site-shell.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteShellComponent {
  private readonly data = inject(PortfolioDataService);

  readonly isMenuOpen = signal(false);
  readonly currentYear = new Date().getFullYear();
  readonly profile = this.data.profile;
  readonly socialLinks = this.data.socialLinks;
  readonly initials = computed(() =>
    this.profile()
      .name.split(' ')
      .map((part) => part.at(0))
      .join('')
      .slice(0, 2)
      .toUpperCase(),
  );

  readonly navItems: readonly NavItem[] = [
    { label: 'Home', fragment: 'home' },
    { label: 'About', fragment: 'about' },
    { label: 'Skills', fragment: 'skills' },
    { label: 'Experience', fragment: 'experience' },
    { label: 'Projects', fragment: 'projects' },
    { label: 'Certifications', fragment: 'certifications' },
    { label: 'Contact', fragment: 'contact' },
  ];

  toggleMenu(): void {
    this.isMenuOpen.update((value) => !value);
  }

  closeMenu(): void {
    this.isMenuOpen.set(false);
  }
}
