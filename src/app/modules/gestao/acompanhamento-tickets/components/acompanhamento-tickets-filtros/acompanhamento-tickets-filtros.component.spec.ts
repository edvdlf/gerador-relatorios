import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AcompanhamentoTicketsFiltrosComponent } from './acompanhamento-tickets-filtros.component';

describe('AcompanhamentoTicketsFiltrosComponent', () => {
  let component: AcompanhamentoTicketsFiltrosComponent;
  let fixture: ComponentFixture<AcompanhamentoTicketsFiltrosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AcompanhamentoTicketsFiltrosComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AcompanhamentoTicketsFiltrosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
