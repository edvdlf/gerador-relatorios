import { StatusTag } from './status-tag.enum';

export interface Atividade {
  titulo: string;
  descricao: string;
  quando: string;       // Ex: "2 min atrás"
  status: StatusTag;
}
