import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';

@Component({
  selector: 'app-skills',
  imports: [SectionHeadingComponent],
  templateUrl: './skills.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkillsComponent {
  private readonly data = inject(PortfolioDataService);

  readonly skills = this.data.skills;
  readonly featuredSkills = computed(() => this.skills().filter((category) => category.featured));
  readonly otherSkills = computed(() => this.skills().filter((category) => !category.featured));
}
