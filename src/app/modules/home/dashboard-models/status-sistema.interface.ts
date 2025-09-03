export interface StatusSistema {
  apiPrincipal: 'Online' | 'Offline';
  processamento: 'Normal' | 'Degradado';
  baseDados: 'Conectado' | 'Desconectado';
  usoCpuPct: number;
  usoMemoriaPct: number;
}
