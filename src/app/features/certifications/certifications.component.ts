import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { fadeUpAnimation } from '../../animations/fade-up.animation';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';

@Component({
  selector: 'app-certifications',
  imports: [SectionHeadingComponent],
  templateUrl: './certifications.component.html',
  animations: [fadeUpAnimation],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CertificationsComponent {
  private readonly data = inject(PortfolioDataService);

  readonly certifications = this.data.certifications;
}
