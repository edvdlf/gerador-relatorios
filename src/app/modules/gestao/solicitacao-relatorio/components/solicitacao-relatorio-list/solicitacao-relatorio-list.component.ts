
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, DatePipe, NgClass, NgFor } from '@angular/common';
import { ProgressBarModule } from 'primeng/progressbar';
import { ButtonModule } from 'primeng/button';

import { SolicitacaoRelatorioService } from '../../services/solicitacao-relatorio.service';
import { Status } from '../../models/solicitacao.model';
import { SolicitacaoRecente, StatusSolicitacao } from '../../models/solicitacao-recente.model';
import { TooltipModule } from 'primeng/tooltip';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-solicitacao-relatorio-list',
  standalone: true,
  imports: [CommonModule, TableModule, TagModule, ButtonModule, ProgressBarModule, TooltipModule],
  templateUrl: './solicitacao-relatorio-list.component.html',
  styleUrls: ['./solicitacao-relatorio-list.component.scss']
})
export class SolicitacaoRelatorioListComponent implements OnInit {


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
