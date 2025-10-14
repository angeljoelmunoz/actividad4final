import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, state, style, transition, animate } from '@angular/animations';

@Component({
  selector: 'app-animated-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './animated-component.component.html',
  styleUrls: ['./animated-component.component.css'],
  animations: [
    trigger('colorAnimation', [
      state('normal', style({
        backgroundColor: '#3498db',
        transform: 'scale(1)'
      })),
      state('highlighted', style({
        backgroundColor: '#e74c3c',
        transform: 'scale(1.1)'
      })),
      transition('normal <=> highlighted', [
        animate('0.3s ease-in-out')
      ])
    ]),
    trigger('fadeInOut', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('0.5s ease-out', style({ opacity: 1 }))
      ]),
      transition(':leave', [
        animate('0.3s ease-in', style({ opacity: 0 }))
      ])
    ])
  ]
})
export class AnimatedComponent {
  animationState = 'normal';
  showContent = true;

  toggleAnimation(): void {
    this.animationState = this.animationState === 'normal' ? 'highlighted' : 'normal';
  }

  toggleContent(): void {
    this.showContent = !this.showContent;
  }
}