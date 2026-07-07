import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { SocialLink } from '../../../models/portfolio.models';

@Component({
  selector: 'app-social-links',
  templateUrl: './social-links.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SocialLinksComponent {
  readonly links = input.required<readonly SocialLink[]>();
}
