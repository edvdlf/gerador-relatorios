import { Component } from '@angular/core';
import { BreadcrumbModule } from 'primeng/breadcrumb';

import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { DropdownModule } from 'primeng/dropdown';
import { InputTextModule } from 'primeng/inputtext';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService } from 'primeng/api';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { CalendarModule } from 'primeng/calendar';

@Component({
  selector: 'app-configuracao-url',
  imports: [
    BreadcrumbModule,
    CommonModule,
    FormsModule,
    ButtonModule,
    DialogModule,
    DropdownModule,
    InputTextModule,
    ConfirmDialogModule,
    CalendarModule,
    TableModule
  ],
  templateUrl: './configuracao-url.component.html',
  styleUrl: './configuracao-url.component.scss'
})
export class ConfiguracaoUrlComponent {

  constructor(private confirmationService: ConfirmationService) {}

  configuracoes = [
    {
      id: 1,
      sistema: 'ELR - NFe Produção',
      tipoDocumento: 'NFe',
      url: 'https://api.elr.avalara.com/v1/documents/...',
      status: true,
      numDownloads: 15420,
      ultimaExecucao: new Date(2024, 0, 15),
      dataCadastro: new Date(2024, 0, 10)
    },
    {
      id: 2,
      sistema: 'TaxDocs Monitor 2.0 - CTe',
      tipoDocumento: 'CTe',
      url: 'https://api.taxdocs.avalara.com/v2/transp...',
      status: true,
      numDownloads: 8930,
      ultimaExecucao: new Date(2024, 0, 15),
      dataCadastro: new Date(2024, 0, 12)
    },
    {
      id: 3,
      sistema: 'TaxDocs Monitor 1.0 - NFSe',
      tipoDocumento: 'NFSe',
      url: 'https://legacy.taxdocs.avalara.com/v1/ser...',
      status: false,
      numDownloads: 2340,
      ultimaExecucao: new Date(2024, 0, 10),
      dataCadastro: new Date(2024, 0, 5)
    }
  ];

  exibirDialog = false;
  editando = false;

  novaConfig = {
    id: 0,
    sistema: '',
    tipoDocumento: '',
    url: '',
    status: true,
    dataCadastro: new Date(),
    numDownloads: 0,
    ultimaExecucao: new Date()
  };

  tiposDocumentos = [
    { label: 'NFe', value: 'NFe' },
    { label: 'CTe', value: 'CTe' },
    { label: 'NFSe', value: 'NFSe' }
  ];

  statusOptions = [
    { label: 'Ativo', value: true },
    { label: 'Inativo', value: false }
  ];

  abrirDialog() {
    this.editando = false;
    this.novaConfig = {
      id: 0,
      sistema: '',
      tipoDocumento: '',
      url: '',
      status: true,
      dataCadastro: new Date(),
      numDownloads: 0,
      ultimaExecucao: new Date()
    };
    this.exibirDialog = true;
  }

  salvarConfig() {
    if (this.editando) {
      const index = this.configuracoes.findIndex(c => c.id === this.novaConfig.id);
      if (index !== -1) {
        this.configuracoes[index] = { ...this.novaConfig };
      }
    } else {
      this.configuracoes.push({
        ...this.novaConfig,
        id: this.configuracoes.length + 1,
        dataCadastro: new Date(),
        ultimaExecucao: new Date(),
        numDownloads: 0
      });
    }

    this.exibirDialog = false;
  }

  cancelar() {
    this.exibirDialog = false;
  }

  editarConfiguracoes(dados: any) {
    this.editando = true;
    this.novaConfig = { ...dados };
    this.exibirDialog = true;
  }

  confirmarExclusao(row: any) {
   this.confirmationService.confirm({
  message: `Tem certeza que deseja excluir a configuração <b>${row.sistema}</b>?`,
  header: 'Confirmação',
  icon: 'pi pi-exclamation-triangle',
  acceptLabel: 'Excluir',
  rejectLabel: 'Cancelar',
  acceptButtonStyleClass: 'p-button-danger p-button-sm',
  rejectButtonStyleClass: 'p-button-text p-button-sm',
  accept: () => {
    this.deletarConfiguracoes(row);
  }
});
  }


  deletarConfiguracoes(dados: any) {
    this.configuracoes = this.configuracoes.filter(c => c.id !== dados.id);
  }

  get totalConfiguracoes(): number {
    return this.configuracoes.length;
  }

  get totalAtivas(): number {
    return this.configuracoes.filter(c => c.status).length;
  }

  get totalOnline(): number {
    return this.configuracoes.filter(c => c.status).length;
  }

  get totalDownloads(): number {
    return this.configuracoes.reduce((sum, c) => sum + c.numDownloads, 0);
  }

}
