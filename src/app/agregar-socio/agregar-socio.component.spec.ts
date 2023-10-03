import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgregarSocioComponent } from './agregar-socio.component';

describe('AgregarSocioComponent', () => {
  let component: AgregarSocioComponent;
  let fixture: ComponentFixture<AgregarSocioComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AgregarSocioComponent]
    });
    fixture = TestBed.createComponent(AgregarSocioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
