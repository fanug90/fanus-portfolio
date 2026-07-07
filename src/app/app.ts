import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SiteShellComponent } from './layout/site-shell/site-shell.component';

@Component({
  selector: 'app-root',
  imports: [SiteShellComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
}
