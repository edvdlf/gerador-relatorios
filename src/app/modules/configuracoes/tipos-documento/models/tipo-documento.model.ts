export interface TipoDocumentoCreate {
  nome: string;
  versao: string;
  descricao?: string | null;
  xsdPath: string;
  ativo: boolean;
}

export interface TipoDocumento extends TipoDocumentoCreate {
  id: string;
  criadoEm: string;   // ISO
  atualizadoEm?: string | null;
}
