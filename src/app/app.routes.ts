import { Routes } from '@angular/router';
import { ShellComponent } from './layout/shell/shell.component';

export const routes: Routes = [
  {
    path: '',
    component: ShellComponent,
    children: [
      // redireciona raiz -> dashboard (melhora breadcrumb)
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },

      {
        path: 'dashboard',
        loadComponent: () =>
          import('./modules/home/home.component').then(m => m.HomeComponent),
        title: 'Dashboard',
        data: { breadcrumb: 'Dashboard' }
      },

      {
        path: 'ajuda',
        loadComponent: () =>
          import('./modules/ajuda/ajuda.component').then(m => m.AjudaComponent),
        title: 'Ajuda',
        data: { breadcrumb: 'Ajuda' }
      },
      {
        path: 'cadastro-material',
        loadComponent: () =>
          import('./features/cadastro-material/cadastro-material.component')
            .then(m => m.CadastroMaterialComponent),
        title: 'Cadastro Material',
        data: { breadcrumb: 'Cadastro Material' }
      },

      // ===== Gestão =====
      {
        path: 'gestao',
        data: { breadcrumb: 'Gestão' },   // nível pai aparece na trilha
        children: [
          {
            path: 'solicitacao-relatorio',
            loadComponent: () =>
              import('./modules/gestao/solicitacao-relatorio/pages/solicitacao-relatorio.component')
                .then(m => m.SolicitacaoRelatorioComponent),
            title: 'Solicitação de Relatório',
            data: { breadcrumb: 'Solicitação de Relatório' }
          },
          {
            path: 'acompanhamento-tickets',
            loadComponent: () =>
              import('./modules/gestao/acompanhamento-tickets/pages/acompanhamento-tickets.component')
                .then(m => m.AcompanhamentoTicketsComponent),
            title: 'Acompanhamento de Tickets',
            data: { breadcrumb: 'Acompanhamento de Tickets' }
          },
          // exemplo com parâmetro dinâmico (opcional)
          {
            path: 'tickets/:id',
            loadComponent: () =>
              import('./modules/gestao/acompanhamento-tickets/pages/acompanhamento-tickets.component')
                .then(m => m.AcompanhamentoTicketsComponent),
            title: 'Detalhe do Ticket',
            data: {
              breadcrumb: (snap: any) => `Ticket #${snap.params['id']}`
            }
          }
        ]
      },

      // ===== Configurações =====
      {
        path: 'configuracoes',
        data: { breadcrumb: 'Configurações' },
        children: [
          {
            path: 'tipos-documento',
            loadComponent: () =>
              import('./modules/configuracoes/tipos-documento/pages/tipos-documento.component')
                .then(m => m.TiposDocumentoComponent),
            title: 'Tipos de Documento',
            data: { breadcrumb: 'Tipos de Documento' }
          },
          {
            path: 'templates',
            loadComponent: () =>
              import('./modules/configuracoes/templates/page/templates/templates.component')
                .then(m => m.TemplatesComponent),
            title: 'Templates',
            data: { breadcrumb: 'Templates' }
          },
          {
            path: 'configuracao-url',
            loadComponent: () =>
              import('./modules/configuracoes/configuracao-url/pages/configuracao-url/configuracao-url.component')
                .then(m => m.ConfiguracaoUrlComponent),
            title: 'Configuração de URL',
            data: { breadcrumb: 'Configuração de URL' }
          }

          // ===== Teste Material =====

        ]
      }
    ]
  },

  // 404
  { path: '**', redirectTo: 'dashboard' }
];
