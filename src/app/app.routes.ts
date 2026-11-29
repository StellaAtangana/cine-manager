import { Routes } from '@angular/router';
import { ListeFilmsComponent } from './pages/liste-films/liste-films';
import { FormulaireFilmComponent } from './pages/formulaire-film/formulaire-film';

export const routes: Routes = [
  {
    path: '',
    component: ListeFilmsComponent,
    pathMatch: 'full'
  },
  {
    path: 'ajouter',
    component: FormulaireFilmComponent
  },
  {
    path: '**',
    redirectTo: ''
  }
];