export interface AcaoRapida {
  id: string;
  titulo: string;
  descricao: string;
  rota?: string;   // routerLink quando existir
  icon?: string;   // classe de ícone (PrimeIcons ou Lucide)
}
