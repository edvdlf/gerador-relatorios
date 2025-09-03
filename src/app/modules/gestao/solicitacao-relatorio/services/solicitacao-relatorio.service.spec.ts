import { TestBed } from '@angular/core/testing';

import { SolicitacaoRelatorioService } from './solicitacao-relatorio.service';

describe('SolicitacaoRelatorioService', () => {
  let service: SolicitacaoRelatorioService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SolicitacaoRelatorioService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
