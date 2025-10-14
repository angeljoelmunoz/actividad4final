import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  trigger, 
  state, 
  style, 
  animate, 
  transition 
} from '@angular/animations';
import { ClickTrackerDirective } from '../../directives/click-tracker.directive';

@Component({
  selector: 'app-animated-component',
  standalone: true,
  imports: [CommonModule, ClickTrackerDirective],
  templateUrl: './animated-component.component.html', 
  styleUrls: ['./animated-component.component.css'],
  animations: [
    trigger('colorAnimation', [
      state('normal', style({
        backgroundColor: '#4CAF50',
        transform: 'scale(1)'
      })),
      state('highlighted', style({
        backgroundColor: '#FF5722',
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
        animate('0.5s ease-in', style({ opacity: 0 }))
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