import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { fadeUpAnimation } from '../../animations/fade-up.animation';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';

@Component({
  selector: 'app-experience',
  imports: [SectionHeadingComponent],
  templateUrl: './experience.component.html',
  animations: [fadeUpAnimation],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperienceComponent {
  private readonly data = inject(PortfolioDataService);

  readonly experiences = this.data.experiences;
}
