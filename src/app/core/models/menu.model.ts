export interface MenuItem {
  id: string;                   // único
  label: string;
  icon?: string;                // classe primeicons, ex: 'pi pi-home'
  route?: string;               // rota interna
  badge?: string | number;
  children?: MenuItem[];        // submenu
  externalUrl?: string;         // link externo (opcional)
}
