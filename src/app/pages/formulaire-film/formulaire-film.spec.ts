import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormulaireFilm } from './formulaire-film';
import { FormulaireFilm } from './formulaire-film.html';


describe('FormulaireFilm', () => {
  let component: FormulaireFilm;
  let fixture: ComponentFixture<FormulaireFilm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormulaireFilm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormulaireFilm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
