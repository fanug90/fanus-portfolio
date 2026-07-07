import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { fadeUpAnimation } from '../../animations/fade-up.animation';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';

@Component({
  selector: 'app-about',
  imports: [SectionHeadingComponent],
  templateUrl: './about.component.html',
  animations: [fadeUpAnimation],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutComponent {
  private readonly data = inject(PortfolioDataService);

  readonly timeline = this.data.aboutTimeline;
}
