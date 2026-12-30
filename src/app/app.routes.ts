// app/app.routes.ts della SHELL
import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  // Route locale della shell
  { path: '', loadComponent: () => import('./features/home/home.component').then(c => c.HomeComponent) },

  // Route che carica il Micro-Frontend "Investimenti"
  // loadChildren usa import() dinamico sul remote di Module Federation
  // Il path 'investimenti/...' viene delegato al router del remote
  {
    path: 'investimenti',
    canActivate: [authGuard],
    loadChildren: () =>
      // Sintassi Module Federation: 'nomeRemote/percorsoEsposto'
      // './routes' corrisponde a ciò che il remote espone nel suo webpack.config
      (import('investimenti/routes') as any).then((m: any) => m.INVESTIMENTI_ROUTES),
  },

  // Route che carica il Micro-Frontend "Assicurazioni"
  {
    path: 'assicurazioni',
    canActivate: [authGuard],
    loadChildren: () =>
      (import('assicurazioni/routes') as any).then((m: any) => m.ASSICURAZIONI_ROUTES),
  },
];