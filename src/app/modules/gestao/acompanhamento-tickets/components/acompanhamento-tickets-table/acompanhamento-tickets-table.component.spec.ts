import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AcompanhamentoTicketsTableComponent } from './acompanhamento-tickets-table.component';

describe('AcompanhamentoTicketsTableComponent', () => {
  let component: AcompanhamentoTicketsTableComponent;
  let fixture: ComponentFixture<AcompanhamentoTicketsTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AcompanhamentoTicketsTableComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AcompanhamentoTicketsTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
