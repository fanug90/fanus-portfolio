import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { fadeUpAnimation } from '../../animations/fade-up.animation';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { SocialLinksComponent } from '../../shared/components/social-links/social-links.component';

@Component({
  selector: 'app-hero',
  imports: [RouterLink, SocialLinksComponent],
  templateUrl: './hero.component.html',
  animations: [fadeUpAnimation],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroComponent {
  private readonly data = inject(PortfolioDataService);

  readonly profile = this.data.profile;
  readonly socialLinks = this.data.socialLinks;
}
