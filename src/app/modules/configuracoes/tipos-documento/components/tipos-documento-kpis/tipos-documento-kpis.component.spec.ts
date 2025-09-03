import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TiposDocumentoKpisComponent } from './tipos-documento-kpis.component';

describe('TiposDocumentoKpisComponent', () => {
  let component: TiposDocumentoKpisComponent;
  let fixture: ComponentFixture<TiposDocumentoKpisComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TiposDocumentoKpisComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TiposDocumentoKpisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
