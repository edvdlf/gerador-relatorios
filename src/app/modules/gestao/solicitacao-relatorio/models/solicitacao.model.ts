export type Status = 'Concluído' | 'Processando' | 'Pendente';

export interface Solicitacao {
  id: number;
  titulo: string;
  tipo: string;
  versao: string;
  dataHora: string;
  registros?: number;
  status: Status;
  progresso?: number; // 0-100 quando Processando
}

