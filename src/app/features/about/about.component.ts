import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';

@Component({
  selector: 'app-about',
  imports: [SectionHeadingComponent],
  templateUrl: './about.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutComponent {
  private readonly data = inject(PortfolioDataService);

  // readonly timeline = this.data.aboutTimeline;

  readonly summaryExpanded = signal(false);
  private readonly expandedLabels = signal<ReadonlySet<string>>(new Set());

  toggleSummary(): void {
    this.summaryExpanded.update((value) => !value);
  }

  isExpanded(label: string): boolean {
    return this.expandedLabels().has(label);
  }

  toggle(label: string): void {
    this.expandedLabels.update((current) => {
      const next = new Set(current);
      next.has(label) ? next.delete(label) : next.add(label);
      return next;
    });
  }
}
