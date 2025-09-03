import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TiposDocumentoTableComponent } from './tipos-documento-table.component';

describe('TiposDocumentoTableComponent', () => {
  let component: TiposDocumentoTableComponent;
  let fixture: ComponentFixture<TiposDocumentoTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TiposDocumentoTableComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TiposDocumentoTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
