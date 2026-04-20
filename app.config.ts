import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes'; // Ensure this points to your routes file

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes)
  ]
};
