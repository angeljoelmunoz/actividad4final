import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClickTrackerDirective } from '../../directives/click-tracker.directive';

@Component({
  selector: 'app-map-component',
  standalone: true,
  imports: [CommonModule, ClickTrackerDirective],
  templateUrl: './map-component.component.html',
  styleUrls: ['./map-component.component.css']
})
export class MapComponent implements OnInit {
  
  markers: any[] = [
    {
      coordinates: [-74.5, 40],
      title: 'Marker 1',
      description: 'Este es un marker de prueba'
    }
  ];

  constructor() { }

  ngOnInit(): void {
  }

  onMarkerClick(marker: any): void {
    alert(`Hiciste click en: ${marker.title}\n${marker.description}`);
  }
}