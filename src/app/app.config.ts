
//import { ApplicationConfig, importProvidersFrom, provideZoneChangeDetection } from '@angular/core';
//import { provideRouter } from '@angular/router';
//import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
//import { providePrimeNG } from 'primeng/config';
//import Lara from '@primeng/themes/lara';
//import Aura from '@primeng/themes/aura';

//import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

//import { routes } from './app.routes';
import { MaterialModule } from './material.module';


import { provideHttpClient, withFetch } from '@angular/common/http';
import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideRouter, withEnabledBlockingInitialNavigation, withInMemoryScrolling } from '@angular/router';
import Aura from '@primeuix/themes/aura';
import { providePrimeNG } from 'primeng/config';
import { routes } from './app.routes';
import { ConfirmationService, MessageService } from 'primeng/api';


export const appConfig: ApplicationConfig = {
    providers: [
        provideRouter(routes, withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }), withEnabledBlockingInitialNavigation()),
        provideHttpClient(withFetch()),
        importProvidersFrom(MaterialModule),
        provideAnimationsAsync(),
        providePrimeNG({ theme: { preset: Aura, options: { darkModeSelector: '.app-dark' } } }),
        ConfirmationService,
        MessageService
    ]
};



