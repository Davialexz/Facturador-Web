import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Editarclientes } from './editarclientes';

describe('Editarclientes', () => {
  let component: Editarclientes;
  let fixture: ComponentFixture<Editarclientes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Editarclientes],
    }).compileComponents();

    fixture = TestBed.createComponent(Editarclientes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
