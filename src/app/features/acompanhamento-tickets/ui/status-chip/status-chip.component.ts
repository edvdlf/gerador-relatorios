import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { TagModule } from 'primeng/tag';
//import { TicketStatus } from '../../models/ticket-status.enum';
//import { TicketStatus, TicketStatus } from '../../../../modules/gestao/acompanhamento-tickets/models/ticket-status.enum';

@Component({
  selector: 'status-chip',
  standalone: true,
  imports: [TagModule],
  template: `<>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StatusChipComponent {
  //@Input({ required: true }) status!: TicketStatus;

  //get label() { return this.status; }

  //get severity(): 'success'|'info'|'warn'|'danger'|undefined {
    //witch (this.status) {
      //case TicketStatus.Concluido:    return 'success';
      //case TicketStatus.Processando:  return 'info';
      //case TicketStatus.Pendente:     return 'warn';
      //case TicketStatus.Erro:         return 'danger';
      //case TicketStatus.Cancelado:    return undefined;
      //default:                        return undefined;
    //}
  //}
}
