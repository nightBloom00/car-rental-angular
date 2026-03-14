import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',  // Home page
    loadComponent: () => import('./pages/home/home').then(m => m.Home)
  },
  {
    path: 'catalogue',  // Catalogue page
    loadComponent: () => import('./pages/catalogue/catalogue').then(m => m.Catalogue)
  },
  {
    path: 'car-details/:id',  // CHANGED from 'voiture/:id' to 'car-details/:id'
    loadComponent: () => import('./pages/car-details/car-details').then(m => m.CarDetails)
  },
  {
    path: 'reservation/:id',  // Reservation
    loadComponent: () => import('./pages/reservation/reservation').then(m => m.Reservation)
  },
  {
    path: 'apropos',  // About page
    loadComponent: () => import('./pages/about/about').then(m => m.About)
  }
];