import { TicketStatus } from './ticket-status.enum';

export type Prioridade = 'Baixa' | 'Media' | 'Alta';

export interface Ticket {
  id: string;
  nome: string;
  tipo: string;           // ex.: 'NFe v4.00', 'CTe v4.00'
  status: TicketStatus;
  prioridade: Prioridade;
  progressoPct: number;   // 0..100
  registros: number;
  tamanhoMb?: number;
  criadoEm: string;       // ISO
  responsavel: string;
}
