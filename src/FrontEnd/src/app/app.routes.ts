import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/investimentos/pages/simulador/simulador')
        .then(m => m.Simulador)
  }
];