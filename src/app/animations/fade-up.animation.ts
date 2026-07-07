import { animate, style, transition, trigger } from '@angular/animations';

export const fadeUpAnimation = trigger('fadeUp', [
  transition(':enter', [
    style({ opacity: 0, transform: 'translateY(16px)' }),
    animate(
      '420ms cubic-bezier(0.2, 0.8, 0.2, 1)',
      style({ opacity: 1, transform: 'translateY(0)' }),
    ),
  ]),
]);
