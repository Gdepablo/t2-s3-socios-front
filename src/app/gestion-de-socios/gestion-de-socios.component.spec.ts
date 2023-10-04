import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionDeSociosComponent } from './gestion-de-socios.component';

describe('GestionDeSociosComponent', () => {
  let component: GestionDeSociosComponent;
  let fixture: ComponentFixture<GestionDeSociosComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GestionDeSociosComponent]
    });
    fixture = TestBed.createComponent(GestionDeSociosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
