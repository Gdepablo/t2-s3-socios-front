import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubdepartamentosComponent } from './subdepartamentos.component';

describe('SubdepartamentosComponent', () => {
  let component: SubdepartamentosComponent;
  let fixture: ComponentFixture<SubdepartamentosComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SubdepartamentosComponent]
    });
    fixture = TestBed.createComponent(SubdepartamentosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
