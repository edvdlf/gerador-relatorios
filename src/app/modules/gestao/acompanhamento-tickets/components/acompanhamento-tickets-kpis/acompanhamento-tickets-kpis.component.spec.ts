import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AcompanhamentoTicketsKpisComponent } from './acompanhamento-tickets-kpis.component';

describe('AcompanhamentoTicketsKpisComponent', () => {
  let component: AcompanhamentoTicketsKpisComponent;
  let fixture: ComponentFixture<AcompanhamentoTicketsKpisComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AcompanhamentoTicketsKpisComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AcompanhamentoTicketsKpisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
