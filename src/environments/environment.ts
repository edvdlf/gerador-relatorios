export const environment = {
  production: false,
  useMock: true,
  api: {
    baseUrl: 'https://api.seudominio.com',
    endpoints: {
      tiposDocumento: '/v1/relatorios/tipos-documento',
      templates: '/v1/relatorios/templates',
      fontesDados: '/v1/relatorios/fontes-dados',
      solicitacoesRecentes: '/relatorios/solicitacoes-recentes',
    }
  }
};
