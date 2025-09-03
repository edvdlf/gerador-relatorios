import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { TipoDocumento } from '../models/tipo-documento.model';
import { delay, Observable, of } from 'rxjs';
import { environment } from '../../../../../environments/environment';
import { Template } from '../models/template.model';
import { FonteDados } from '../models/fonte-dados.model';
import { SolicitacaoRecente } from '../models/solicitacao-recente.model';

type ApiEndpoints = Readonly<{
  tiposDocumento: string;
  templates: string;
  fontesDados: string;
  solicitacoesRecentes:string;
}>;


@Injectable({ providedIn: 'root' })
export class SolicitacaoRelatorioService {

  private http = inject(HttpClient);

  private get baseUrl() {
    return environment.api?.baseUrl ?? '';
  }


  private readonly endpoints: ApiEndpoints = Object.freeze({
    tiposDocumento: environment.api?.endpoints?.tiposDocumento ?? '/tipos-documento',
    templates:      environment.api?.endpoints?.templates      ?? '/templates',
    fontesDados:    environment.api?.endpoints?.fontesDados    ?? '/fontes-dados',
    solicitacoesRecentes:    environment.api?.endpoints?.solicitacoesRecentes   ?? '/solicitacoes-recentes',
  });

  private buildUrl(path: string, query?: Record<string, string | number | boolean | undefined>): string {
    const base = `${this.baseUrl}${path}`;
    if (!query) return base;
    const params = Object.entries(query)
      .filter(([, v]) => v !== undefined && v !== null && `${v}` !== '')
      .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`)
      .join('&');
    return params ? `${base}?${params}` : base;
  }

   // ---- TIPOS DE DOCUMENTO ----
  getAllTiposDocumento(): Observable<TipoDocumento[]> {
    if (environment.useMock) {
      const mock: TipoDocumento[] = [
        { label: 'NFe V4.0',  value: 'NFe V4.0' },
        { label: 'CTe V4.0',  value: 'CTe V4.0' },
        { label: 'NFSe V4.0', value: 'NFSe V4.0' },
      ];
      return of(mock).pipe(delay(150));
    }
    return this.http.get<TipoDocumento[]>(this.buildUrl(this.endpoints.tiposDocumento));
  }

  // ---- TEMPLATES ----
  getAllTemplates(): Observable<Template[]> {
    if (environment.useMock) {
      const mock: Template[] = [
        { label: 'Template NFe Básico',   value: 'Template NFe Básico' },
        { label: 'Template CTe Completo', value: 'Template CTe Completo' },
      ];
      return of(mock).pipe(delay(150));
    }
    return this.http.get<Template[]>(this.buildUrl(this.endpoints.templates));
  }

  // ---- FONTES DE DADOS ----
  getAllFonteDeDados(): Observable<FonteDados[]> {
    if (environment.useMock) {
      const mock: FonteDados[] = [
        { label: 'Fonte de Dados 1', value: 'Fonte de Dados 1' },
        { label: 'Fonte de Dados 2', value: 'Fonte de Dados 2' },
      ];
      return of(mock).pipe(delay(150));
    }
    return this.http.get<FonteDados[]>(this.buildUrl(this.endpoints.fontesDados));
  }

  getSolicitacoesRecentes(): Observable<SolicitacaoRecente[]> {
    if (environment.useMock) {
      const mock: SolicitacaoRecente[] = [
        {
          id: '1',
          titulo: 'Relatório NFe Janeiro 2024',
          tipo: 'NFe',
          versao: 'v4.00',
          registros: 1250,
          dataHora: '2024-01-15T10:30:00',
          status: 'CONCLUIDO'
        },
        {
          id: '2',
          titulo: 'Análise CTe Dezembro',
          tipo: 'CTe',
          versao: 'v4.00',
          registros: 890,
          dataHora: '2024-01-15T08:15:00',
          status: 'PROCESSANDO',
          progresso: 65
        },
        {
          id: '3',
          titulo: 'Validação NFSe Municipal',
          tipo: 'NFSe',
          versao: 'v1.00',
          registros: 456,
          dataHora: '2024-01-14T16:45:00',
          status: 'PENDENTE'
        }
      ];
      return of(mock).pipe(delay(300));
    }

    // Produção: chama a API real
    const url = `${this.baseUrl}${this.endpoints.solicitacoesRecentes}`;
    return this.http.get<SolicitacaoRecente[]>(url);
  }


}
