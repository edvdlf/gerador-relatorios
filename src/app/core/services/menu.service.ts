
import { Injectable, signal } from '@angular/core';
import { MenuItem } from '../models/menu.model';

@Injectable({ providedIn: 'root' })
export class MenuService {
  // Se quiser, troque para buscar de API e atualizar o signal.
  private readonly _items = signal<MenuItem[]>([
    { id: 'dash', label: 'Dashboard', icon: 'pi pi-home', route: '/' , badge: 3 },

    {
      id: 'gest', label: 'Gestão', icon: 'pi pi-shopping-bag',
      children: [
        { id: 'solici-rel', label: 'Solicitação de Relatório', route: '/gestao/solicitacao-relatorio' },
        { id: 'acomp-tick', label: 'Acompanhamento de Tickets', route: '/gestao/acompanhamento-tickets' }
      ]
    },
    { id: 'multi', label: 'Configurações', icon: 'pi pi-sitemap',
      children: [
        { id: 'lvl-1', label: 'Tipos de Documento', route: '/configuracoes/tipos-documento' },
        { id: 'lvl-2', label: 'Templates', route: '/configuracoes/templates' },
        { id: 'lvl-2', label: 'Configuração de Url', route: '/configuracoes/configuracao-url' },
      ]
    },

    { id: 'help', label: 'Ajuda', icon: 'pi pi-question-circle', route: '/ajuda' },
    //{ id: 'teste', label: 'Material', icon: 'pi pi-question-circle', route: '/cadastro-material' },
  ]);

  items() { return this._items(); }
}
