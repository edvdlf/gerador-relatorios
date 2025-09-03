import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { TooltipModule } from 'primeng/tooltip';

type Option = { label: string; value: string | null };

@Component({
  selector: 'app-acompanhamento-tickets-filtros',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputTextModule,
    SelectModule,
    IconFieldModule,
    InputIconModule,
    TooltipModule,
  ],
  templateUrl: './acompanhamento-tickets-filtros.component.html',
  styleUrl: './acompanhamento-tickets-filtros.component.scss'
})
export class AcompanhamentoTicketsFiltrosComponent {
  @Output() filtersChange = new EventEmitter<{ query: string; status: string | null; tipo: string | null }>();

  form: FormGroup;

  statusOptions: Option[] = [
    { label: 'Todos os Status', value: null },
    { label: 'Concluído', value: 'CONCLUIDO' },
    { label: 'Processando', value: 'PROCESSANDO' },
    { label: 'Pendente', value: 'PENDENTE' },
    { label: 'Erro', value: 'ERRO' },
    { label: 'Cancelado', value: 'CANCELADO' },
  ];

  tipoOptions: Option[] = [
    { label: 'Todos os Tipos', value: null },
    { label: 'NFe', value: 'NFE' },
    { label: 'CTe', value: 'CTE' },
    { label: 'Outros', value: 'OUTROS' },
  ];

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      query: [''],
      status: [null],
      tipo: [null],
    });

    // emite sempre que qualquer filtro muda
    this.form.valueChanges.subscribe(v => this.filtersChange.emit(v));
  }
}
