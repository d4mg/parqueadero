import { Routes } from '@angular/router';
import { RegistroComponent } from './pages/registro/registro.component';
import { ListadoComponent } from './pages/listado/listado.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent),
    title: 'Inicio'
  },
  {
    path: 'listado',
    loadComponent: () => import('./pages/listado/listado.component').then(m => m.ListadoComponent),
    title: 'Listado de Vehículos'
  },
  {
    path: 'tarifas',
    loadComponent: () => import('./pages/tarifas/tarifas.component').then(m => m.TarifasComponent),
    title: 'Tarifas'
  },
  {
    path: 'registro',
    loadComponent: () => import('./pages/registro/registro.component').then(m => m.RegistroComponent),
    title: 'Registros'
  },
  {
    path: '**',
    redirectTo: 'home'
  },
  {
    path: 'registro',
    component: RegistroComponent
  },
  {
    path: 'listado',
    component: ListadoComponent
  },
  {
    path: '**',
    redirectTo: 'home'
  }
];
