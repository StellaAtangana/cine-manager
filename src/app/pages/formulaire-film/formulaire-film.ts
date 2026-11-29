
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Film } from '../../models/film';
import { FilmService } from '../../services/film';
import { Router } from '@angular/router';

@Component({
  selector: 'app-formulaire-film',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './formulaire-film.html',
  styleUrls: ['./formulaire-film.css']
})
export class FormulaireFilmComponent {

  nouveauFilm: Film = {
    titre: '',
    realisateur: '',
    description: '',
    imageUrl: ''
  };

  constructor(
    private filmService: FilmService,
    private router: Router
  ) {}

  ajouter() {
    this.filmService.ajouterFilm(this.nouveauFilm);
    this.router.navigate(['/']);
  }
}
