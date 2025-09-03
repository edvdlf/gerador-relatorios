import { Component, EventEmitter, Input, Output } from '@angular/core';

import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { NgFor, NgIf } from '@angular/common';
import { Kpis } from '../../models/ticket-kpi.model';
import { TicketStatus } from '../../models/ticket-status.enum';


@Component({
  selector: 'app-acompanhamento-tickets-kpis',
  standalone: true,
  imports: [CardModule, ButtonModule],
  templateUrl: './acompanhamento-tickets-kpis.component.html',
  styleUrl: './acompanhamento-tickets-kpis.component.scss'
})
export class AcompanhamentoTicketsKpisComponent {

  @Input({ required: true }) kpis!: Kpis;
  @Output() performance = new EventEmitter<void>();
  @Output() export = new EventEmitter<void>();
  status: any;

  get items() {
    const k = this.kpis ?? ({} as Kpis);
    return [
      { label: 'Total', value: k.total ?? 0 },
      { label: 'Concluído', value: k.concluido ?? 0 },
      { label: 'Processando', value: k.processando ?? 0 },
      { label: 'Pendente', value: k.pendente ?? 0 },
      { label: 'Erro', value: k.erro ?? 0 },
      { label: 'Cancelado', value: k.cancelado ?? 0 },
    ];
  }

  get severity(): 'success'|'info'|'warn'|'danger'|undefined {
    switch (this.status) {
      case TicketStatus.Concluido:    return 'success';
      case TicketStatus.Processando:  return 'info';
      case TicketStatus.Pendente:     return 'warn';
      case TicketStatus.Erro:         return 'danger';
      case TicketStatus.Cancelado:    return undefined;
      default:                        return undefined;
    }
  }

}
