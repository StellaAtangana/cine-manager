import { Injectable } from '@angular/core';
import { Film } from '../models/film';

@Injectable({
  providedIn: 'root'
})
export class FilmService {
films: Film[] = [
  {
    id: 1,
    titre: 'Barbie',
    realisateur: 'Greta Gerwig',
    description: 'Barbie part dans le monde réel et découvre la société humaine.',
    imageUrl: 'https://staticc.sportskeeda.com/editor/2023/04/21a9a-16813994083344-1920.jpg'
  },
  {
    id: 2,
    titre: 'No Hard Feelings',
    realisateur: 'Gene Stupnitsky',
    description: 'Une femme est engagée par des parents pour aider leur fils timide à gagner confiance.',
    imageUrl: 'https://pbs.twimg.com/media/Fw8ht65aQAAqlo6.jpg:large'
  },
  {
    id: 3,
    titre: 'Anyone But You',
    realisateur: 'Will Gluck',
    description: 'Deux personnes qui ne s’aiment pas doivent faire semblant d’être en couple.',
    imageUrl: 'https://staticeu.sweet.tv/images/cache/horizontal_posters/BCMN6AISAJSW4IA5FIBAQAQ=/252051-anyone-but-you_.jpg'
  },
  {
    id: 4,
    titre: 'Mean Girls',
    realisateur: 'Samantha Jayne & Arturo Perez Jr.',
    description: 'Une nouvelle élève découvre les règles sociales du lycée.',
    imageUrl: 'https://wakelandaccess.com/wp-content/uploads/2024/01/New-Mean-Girls-Movie-musical.webp'
  }
];

  getFilms(): Film[] {
    return this.films;
  }
  ajouterFilm(film: Film) {
      film.id = Math.max(0, ...this.films.map(f => f.id ?? 0)) + 1;
      this.films.push(film);
    }
  supprimerFilm(id: number) {
      this.films = this.films.filter(f => f.id !== id);
    }
}
