import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { fadeUpAnimation } from '../../animations/fade-up.animation';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';
import { SocialLinksComponent } from '../../shared/components/social-links/social-links.component';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, SectionHeadingComponent, SocialLinksComponent],
  templateUrl: './contact.component.html',
  animations: [fadeUpAnimation],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactComponent {
  private readonly formBuilder = inject(NonNullableFormBuilder);
  private readonly data = inject(PortfolioDataService);

  readonly profile = this.data.profile;
  readonly socialLinks = this.data.socialLinks;
  readonly form = this.formBuilder.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(20)]],
  });

  markSubmitted(): void {
    this.form.markAllAsTouched();
  }
}
