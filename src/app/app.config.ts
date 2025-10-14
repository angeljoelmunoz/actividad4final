import { ApplicationConfig, isDevMode } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideStore } from '@ngrx/store';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideMapboxGL } from 'ngx-mapbox-gl';

import { routes } from './app.routes';
import { clickReducer } from './store/click.reducer';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
    provideAnimations(),
    provideStore({ clicks: clickReducer }),
    provideStoreDevtools({ maxAge: 25, logOnly: !isDevMode() }),
    provideMapboxGL({
      accessToken: 'pk.eyJ1IjoiZGF5cmFmZXJuYW5kYSIsImEiOiJjbDFqM2ptY2UwMG5vM2RwOGV0cHQ1ejVnIn0.8uOQF1eCe1kBB1r+qsr9Iw'
    })
  ]
};