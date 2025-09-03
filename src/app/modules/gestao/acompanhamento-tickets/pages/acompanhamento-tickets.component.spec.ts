import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AcompanhamentoTicketsComponent } from './acompanhamento-tickets.component';

describe('AcompanhamentoTicketsComponent', () => {
  let component: AcompanhamentoTicketsComponent;
  let fixture: ComponentFixture<AcompanhamentoTicketsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AcompanhamentoTicketsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AcompanhamentoTicketsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
