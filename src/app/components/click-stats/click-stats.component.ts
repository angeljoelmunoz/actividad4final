import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClickTrackerDirective } from '../../directives/click-tracker.directive';

@Component({
  selector: 'app-click-stats',
  standalone: true,
  imports: [CommonModule, ClickTrackerDirective],
  templateUrl: './click-stats.component.html',
  styleUrls: ['./click-stats.component.css']
})
export class ClickStatsComponent {
  onResetClick(): void {
    console.log('Botón de reset clickeado');
    alert('La funcionalidad de reset se implementará con NgRx');
  }
}
