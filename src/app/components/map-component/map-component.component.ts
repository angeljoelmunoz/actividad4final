import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClickTrackerDirective } from '../../directives/click-tracker.directive';
import {
  MapComponent as MapboxMapComponent,
  MarkerComponent,
  PopupComponent
} from 'ngx-mapbox-gl';

@Component({
  selector: 'app-map-component',
  standalone: true,
  imports: [
    CommonModule,
    ClickTrackerDirective,
    MapboxMapComponent,
    MarkerComponent,
    PopupComponent
  ],
  templateUrl: './map-component.component.html',
  styleUrls: ['./map-component.component.css']
})
export class MapComponent implements OnInit {

  center: [number, number] = [-74.5, 40];
  markerPosition: [number, number] = [-74.5, 40];

  showPopup = false;
  popupText = '¡Marker interactivo clickeado!';

  constructor() { }

  ngOnInit(): void {
  }

  onMarkerClick(): void {
    this.showPopup = true;
    console.log('Marker clickeado - evento de tracking activado');
  }

  onMapClick(event: any): void {
    console.log('Mapa clickeado en:', event.lngLat);
  }
}