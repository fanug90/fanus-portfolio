import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { fadeUpAnimation } from '../../animations/fade-up.animation';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';

@Component({
  selector: 'app-skills',
  imports: [SectionHeadingComponent],
  templateUrl: './skills.component.html',
  animations: [fadeUpAnimation],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkillsComponent {
  private readonly data = inject(PortfolioDataService);

  readonly skills = this.data.skills;
}
