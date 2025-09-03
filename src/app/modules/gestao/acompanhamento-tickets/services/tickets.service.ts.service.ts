import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, of, delay, map } from 'rxjs';

import { environment } from '../../../../../environments/environment';
import { Kpis } from '../models/ticket-kpi.model';

// ===== Tipos =====
export type TicketStatus = 'CONCLUIDO' | 'PROCESSANDO' | 'PENDENTE' | 'ERRO' | 'CANCELADO';
export type TicketTipo   = 'NFE' | 'CTE' | 'OUTROS';

export interface Ticket {
  id: string;
  nome: string;
  status: TicketStatus;
  tipo: TicketTipo;
  criadoEm: string; // ISO
}

export interface TicketFilters {
  query?: string;
  status?: TicketStatus | null;
  tipo?: TicketTipo | null;
}

// ===== Service =====
@Injectable({ providedIn: 'root' })
export class TicketsService {
  private http = inject(HttpClient);
  private base = environment.api?.baseUrl ?? '';

  // Mock ÚNICO e consistente com os tipos
  private readonly mock: Ticket[] = [
    { id: 'TCK-1001', nome: 'Importação NFe Janeiro', status: 'CONCLUIDO',   tipo: 'NFE',   criadoEm: '2025-08-20T10:00:00Z' },
    { id: 'TCK-1002', nome: 'CTe Goiás',               status: 'PROCESSANDO', tipo: 'CTE',   criadoEm: '2025-08-29T11:30:00Z' },
    { id: 'TCK-1003', nome: 'Job pendente',            status: 'PENDENTE',    tipo: 'OUTROS',criadoEm: '2025-08-28T09:15:00Z' },
    { id: 'TCK-1004', nome: 'Carga fiscal',            status: 'ERRO',        tipo: 'NFE',   criadoEm: '2025-08-27T18:40:00Z' },
    { id: 'TCK-1005', nome: 'Cancelamento lote',       status: 'CANCELADO',   tipo: 'CTE',   criadoEm: '2025-08-26T14:05:00Z' },
  ];

  /** Lista bruta (sem filtros). Use somente se realmente precisar. */
  list(params?: any): Observable<Ticket[]> {
    if (environment.useMock) return of(this.mock).pipe(delay(200));
    return this.http.get<Ticket[]>(`${this.base}/tickets`, { params });
  }

  /** Busca com filtros (mock ou API real). */
  searchTickets(filters: TicketFilters): Observable<Ticket[]> {
    if (environment.useMock) {
      return of(this.filterTickets(this.mock, filters)).pipe(delay(200));
    }
    // API real: envia filtros como query params
    const params = {
      query: filters.query ?? '',
      status: filters.status ?? '',
      tipo: filters.tipo ?? '',
    };
    return this.http.get<Ticket[]>(`${this.base}/tickets`, { params });
  }

  /** KPIs (mock calcula local; API real consulta endpoint). */
  getKpis(filters: TicketFilters = {}): Observable<Kpis> {
    if (environment.useMock) {
      const filtrados = this.filterTickets(this.mock, filters);
      return of(this.calcularKpis(filtrados)).pipe(delay(150));
    }
    const params = {
      query: filters.query ?? '',
      status: filters.status ?? '',
      tipo: filters.tipo ?? '',
    };
    return this.http.get<Kpis>(`${this.base}/tickets/kpis`, { params });
  }

  // ===== Helpers =====
  private filterTickets(items: Ticket[], filters: TicketFilters): Ticket[] {
    const q  = (filters.query ?? '').trim().toLowerCase();
    const st = filters.status ?? null;
    const tp = filters.tipo ?? null;

    return items.filter(t => {
      const matchesQuery =
        !q || t.id.toLowerCase().includes(q) || t.nome.toLowerCase().includes(q);
      const matchesStatus = !st || t.status === st;
      const matchesTipo   = !tp || t.tipo === tp;
      return matchesQuery && matchesStatus && matchesTipo;
    });
  }

  private calcularKpis(tickets: Ticket[]): Kpis {
    return {
      total: tickets.length,
      concluido:  tickets.filter(t => t.status === 'CONCLUIDO').length,
      processando: tickets.filter(t => t.status === 'PROCESSANDO').length,
      pendente:   tickets.filter(t => t.status === 'PENDENTE').length,
      erro:       tickets.filter(t => t.status === 'ERRO').length,
      cancelado:  tickets.filter(t => t.status === 'CANCELADO').length,
    };
  }
}
