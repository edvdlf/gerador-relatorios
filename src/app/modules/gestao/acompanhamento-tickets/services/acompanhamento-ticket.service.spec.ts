import { TestBed } from '@angular/core/testing';

import { AcompanhamentoTicketService } from './acompanhamento-ticket.service';

describe('AcompanhamentoTicketService', () => {
  let service: AcompanhamentoTicketService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AcompanhamentoTicketService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
