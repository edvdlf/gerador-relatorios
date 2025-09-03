
import { Component, inject, signal } from '@angular/core';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { AcompanhamentoTicketsKpisComponent } from "../components/acompanhamento-tickets-kpis/acompanhamento-tickets-kpis.component";
import { TicketsService } from '../services/tickets.service.ts.service';
import { Kpis } from '../models/ticket-kpi.model';
import { AcompanhamentoTicketsFiltrosComponent } from "../components/acompanhamento-tickets-filtros/acompanhamento-tickets-filtros.component";
import { AcompanhamentoTicketsTableComponent } from "../components/acompanhamento-tickets-table/acompanhamento-tickets-table.component";

@Component({
  selector: 'app-acompanhamento-tickets',
  standalone: true,
  imports: [BreadcrumbModule, AcompanhamentoTicketsKpisComponent, AcompanhamentoTicketsFiltrosComponent, AcompanhamentoTicketsTableComponent],
  templateUrl: './acompanhamento-tickets.component.html',
  styleUrl: './acompanhamento-tickets.component.scss',
})
export class AcompanhamentoTicketsComponent {


  private service = inject(TicketsService);

  kpis = signal<Kpis>({
    total: 0, concluido: 0, processando: 0, pendente: 0, erro: 0, cancelado: 0,
  });

  ngOnInit() {
    this.service.getKpis().subscribe(val => this.kpis.set(val));
  }

  onFilters(f: { query: string; status: string | null; tipo: string | null }) {
  // chame o service para buscar/filtrar a tabela/lista de tickets
}
  onPerformance() { console.log('Relatório de performance'); }
  onExport() { console.log('Exportar dados'); }
}
