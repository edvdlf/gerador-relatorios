import { Component, inject, OnInit } from '@angular/core';
import { SolicitacaoRecente, StatusSolicitacao } from '../../../../gestao/solicitacao-relatorio/models/solicitacao-recente.model';
import { SolicitacaoRelatorioService } from '../../../../gestao/solicitacao-relatorio/services/solicitacao-relatorio.service';
import { TableModule } from "primeng/table";
import { ProgressBar, ProgressBarModule } from "primeng/progressbar";
import { Tag, TagModule } from "primeng/tag";
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';

@Component({
  selector: 'app-tipos-documento-table',
  imports: [CommonModule, TableModule, TagModule, ButtonModule, ProgressBarModule, TooltipModule],
  templateUrl: './tipos-documento-table.component.html',
  styleUrl: './tipos-documento-table.component.scss'
})
export class TiposDocumentoTableComponent implements OnInit {
private solicitacaoRelatorioService = inject(SolicitacaoRelatorioService);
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
