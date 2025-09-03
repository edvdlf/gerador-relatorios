import { ChangeDetectionStrategy, Component, Input, Output, EventEmitter } from '@angular/core';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { NgFor, NgIf } from '@angular/common';

export interface Kpis {
  total: number;
  concluido: number;
  processando: number;
  pendente: number;
  erro: number;
  cancelado: number;
}

@Component({
  selector: 'kpi-cards',
  standalone: true,
  imports: [CardModule, ButtonModule, NgFor, NgIf],
  template: `
  <div class="grid gap-3 md:grid-cols-3 lg:grid-cols-6">
    <p-card *ngFor="let k of items">
      <div class="text-sm text-color-secondary">{{k.label}}</div>
      <div class="text-3xl font-semibold mt-2">{{k.value}}</div>
    </p-card>
  </div>

  <div class="flex gap-2 mt-3">
    <button pButton type="button" label="Relatório de Performance" (click)="performance.emit()"></button>
    <button pButton type="button" label="Exportar Dados"  (click)="export.emit()"></button>
  </div>
  `,
  styles: [``],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class KpiCardsComponent {
  @Input({ required: true }) kpis!: Kpis;
  @Output() performance = new EventEmitter<void>();
  @Output() export = new EventEmitter<void>();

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
}
