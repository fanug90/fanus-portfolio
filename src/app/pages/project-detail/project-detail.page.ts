import { ChangeDetectionStrategy, Component, computed, effect, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { SeoService } from '../../core/services/seo.service';
import { Project } from '../../models/portfolio.models';

@Component({
  selector: 'app-project-detail-page',
  imports: [RouterLink],
  templateUrl: './project-detail.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectDetailPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly data = inject(PortfolioDataService);
  private readonly seo = inject(SeoService);
  private readonly slug = signal(this.route.snapshot.paramMap.get('slug') ?? '');

  readonly project = computed<Project | undefined>(() =>
    this.data.projects().find((project) => project.slug === this.slug()),
  );

  constructor() {
    this.route.paramMap.pipe(takeUntilDestroyed()).subscribe((params) => {
      this.slug.set(params.get('slug') ?? '');
    });

    effect(() => {
      const project = this.project();

      if (project) {
        this.seo.update({
          title: `${project.title} | Full Stack Project Case Study`,
          description: project.description,
          image: project.screenshotUrl,
        });
      }
    });
  }
}
