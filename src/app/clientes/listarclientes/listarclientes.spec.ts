import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Listarclientes } from './listarclientes';

describe('Listarclientes', () => {
  let component: Listarclientes;
  let fixture: ComponentFixture<Listarclientes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Listarclientes],
    }).compileComponents();

    fixture = TestBed.createComponent(Listarclientes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
