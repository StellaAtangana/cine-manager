import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FilmService } from '../../services/film';
import { Film } from '../../models/film';

@Component({
  selector: 'app-liste-films',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './liste-films.html',
  styleUrls: ['./liste-films.css']
})
export class ListeFilmsComponent {

  films: Film[] = [];

  constructor(private filmService: FilmService) {
    this.films = this.filmService.getFilms();
  }

  supprimer(id: number) {
    this.filmService.supprimerFilm(id);
    this.films = this.filmService.getFilms();
  }
}
