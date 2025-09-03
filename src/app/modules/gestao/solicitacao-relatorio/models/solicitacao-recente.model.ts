export type Status = 'Concluído' | 'Processando' | 'Pendente';

export type StatusSolicitacao = 'CONCLUIDO' | 'PROCESSANDO' | 'PENDENTE';

export interface SolicitacaoRecente {
  id: string;
  titulo: string;        // ex: "Relatório NFe Janeiro 2024"
  tipo: string;          // ex: "NFe"
  versao: string;        // ex: "v4.00"
  registros: number;     // ex: 1250
  dataHora: string;      // ISO: "2024-01-15T10:30:00"
  status: string;
  progresso?: number;    // 0..100 (só quando PROCESSANDO)
}
