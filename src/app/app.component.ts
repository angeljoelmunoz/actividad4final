import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MapComponent } from './components/map-component/map-component.component';
import { AnimatedComponent } from './components/animated-component/animated-component.component';
import { ClickStatsComponent } from './components/click-stats/click-stats.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    MapComponent,
    AnimatedComponent,
    ClickStatsComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'angular-tracking-app-final';
}