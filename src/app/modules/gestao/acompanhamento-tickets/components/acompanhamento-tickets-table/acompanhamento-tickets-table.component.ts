import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { ProgressBarModule } from 'primeng/progressbar';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { TooltipModule } from 'primeng/tooltip';
import { SolicitacaoRecente, StatusSolicitacao } from '../../../solicitacao-relatorio/models/solicitacao-recente.model';
import { SolicitacaoRelatorioService } from '../../../solicitacao-relatorio/services/solicitacao-relatorio.service';

@Component({
  selector: 'app-acompanhamento-tickets-table',
  imports: [CommonModule, TableModule, TagModule, ButtonModule, ProgressBarModule, TooltipModule],
  templateUrl: './acompanhamento-tickets-table.component.html',
  styleUrl: './acompanhamento-tickets-table.component.scss'
})
export class AcompanhamentoTicketsTableComponent {

private solicitacaoRelatorioService = inject(SolicitacaoRelatorioService);
  //private datePipe = inject(DatePipe);

  loading = false;
  itens: SolicitacaoRecente[] = [];

  ngOnInit(): void {
    this.carregarSolicitacoes();
  }

carregarSolicitacoes(): void {
    this.loading = true;
    this.solicitacaoRelatorioService.getSolicitacoesRecentes().subscribe({
      next: (lista) => (this.itens = lista ?? []),
      error: (err) => {
        console.error('Falha ao buscar solicitações recentes', err);
        this.itens = [];
      },
      complete: () => (this.loading = false)
    });
  }

  statusSeverity(st: StatusSolicitacao): 'success' | 'info' | 'warning' {
    switch (st) {
      case 'CONCLUIDO':
        return 'success';
      case 'PROCESSANDO':
        return 'info';
      default:
        return 'warning';
    }
  }

  //formatarData(iso: string): string {
   // return this.datePipe.transform(iso, "dd/MM/yyyy, HH:mm") ?? '';
  //}
  visualizar(item: SolicitacaoRecente) {
    console.log('Visualizar', item.id);
    // navega/abre diálogo…
  }
  download(item: SolicitacaoRecente) {
    console.log('Download', item.id);
    // chama endpoint de download…
  }

  excluir(item: SolicitacaoRecente) {
    console.log('Excluir', item.id);
    // confirma e remove…
  }



}
