import { TestBed } from '@angular/core/testing';

import { AcompanhamentoTicketsStoreService } from './acompanhamento-tickets.store.service';

describe('AcompanhamentoTicketsStoreService', () => {
  let service: AcompanhamentoTicketsStoreService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AcompanhamentoTicketsStoreService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
