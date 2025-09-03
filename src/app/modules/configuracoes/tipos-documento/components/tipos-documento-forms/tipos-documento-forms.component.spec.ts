import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TiposDocumentoFormsComponent } from './tipos-documento-forms.component';

describe('TiposDocumentoFormsComponent', () => {
  let component: TiposDocumentoFormsComponent;
  let fixture: ComponentFixture<TiposDocumentoFormsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TiposDocumentoFormsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TiposDocumentoFormsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
