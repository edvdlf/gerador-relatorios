import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { delay, Observable, of } from 'rxjs';

import { environment } from '../../../../../environments/environment';
import { TipoDocumento, TipoDocumentoCreate } from '../models/tipo-documento.model';

type ApiEndpoints = Readonly<{
  tiposDocumento: string;
  templates: string;
  fontesDados: string;
  solicitacoesRecentes: string;
}>;

@Injectable({ providedIn: 'root' })
export class TiposDocumentoService {
  private http = inject(HttpClient);

  private get baseUrl(): string {
    return environment.api?.baseUrl ?? '';
  }

  private get endpoints(): ApiEndpoints {
    // fallback simples se não tiver no environment
    return (
      (environment.api?.endpoints as ApiEndpoints) ?? {
        tiposDocumento: '/tipos-documento',
        templates: '/templates',
        fontesDados: '/fontes-dados',
        solicitacoesRecentes: '/solicitacoes-recentes',
      }
    );
  }

  /** POST /tipos-documento */
  createTipoDocumento(payload: TipoDocumentoCreate): Observable<TipoDocumento> {
    if (environment.useMock) {
      const now = new Date().toISOString();
      const mock: TipoDocumento = {
        id: cryptoRandomId(),
        criadoEm: now,
        atualizadoEm: null,
        ...payload,
      };
      return of(mock).pipe(delay(700));
    }
    const url = `${this.baseUrl}${this.endpoints.tiposDocumento}`;
    return this.http.post<TipoDocumento>(url, payload);
  }

  /** GET /tipos-documento */
  listarTiposDocumento(): Observable<TipoDocumento[]> {
    if (environment.useMock) {
      const now = new Date().toISOString();
      const mocks: TipoDocumento[] = [
        {
          id: 'tdoc_1',
          nome: 'NFe v4.00',
          versao: '4.00',
          descricao: 'Documento fiscal eletrônico NFe',
          xsdPath: '/schemas/nfe_v4.00.xsd',
          ativo: true,
          criadoEm: now,
          atualizadoEm: null,
        },
        {
          id: 'tdoc_2',
          nome: 'CTe v4.00',
          versao: '4.00',
          descricao: 'Conhecimento de Transporte Eletrônico',
          xsdPath: '/schemas/cte_v4.00.xsd',
          ativo: true,
          criadoEm: now,
          atualizadoEm: null,
        },
        {
          id: 'tdoc_3',
          nome: 'Outros',
          versao: '1.0',
          descricao: 'Modelos diversos',
          xsdPath: '/schemas/outros_1.0.xsd',
          ativo: false,
          criadoEm: now,
          atualizadoEm: null,
        },
      ];
      return of(mocks).pipe(delay(500));
    }
    const url = `${this.baseUrl}${this.endpoints.tiposDocumento}`;
    return this.http.get<TipoDocumento[]>(url);
  }
}

/** ID aleatório simples para mock (fora da classe) */
function cryptoRandomId(): string {
  try {
    const arr = new Uint8Array(8);
    crypto.getRandomValues(arr);
    return 'tdoc_' + Array.from(arr).map(b => b.toString(16).padStart(2, '0')).join('');
  } catch {
    return 'tdoc_' + Math.random().toString(16).slice(2);
  }
}
