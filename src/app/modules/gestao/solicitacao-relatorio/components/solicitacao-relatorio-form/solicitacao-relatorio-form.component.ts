import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormsModule,
  ReactiveFormsModule,
  FormBuilder,
  Validators,
} from '@angular/forms';

// PrimeNG
import { InputTextModule } from 'primeng/inputtext';

import { CalendarModule } from 'primeng/calendar';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { ProgressBarModule } from 'primeng/progressbar';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { TooltipModule } from 'primeng/tooltip';
import { DividerModule } from 'primeng/divider';
import { ChipsModule } from 'primeng/chips';
import { SelectModule } from 'primeng/select';
import { SelectButtonModule } from 'primeng/selectbutton';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { TipoDocumento } from '../../models/tipo-documento.model';
import { MessageService } from 'primeng/api';
import { finalize, tap, catchError, of } from 'rxjs';
import { SolicitacaoRelatorioService } from '../../services/solicitacao-relatorio.service';
import { Template } from '../../models/template.model';
import { FonteDados } from '../../models/fonte-dados.model';
import { DatePickerModule } from 'primeng/datepicker';
import { DatePicker } from 'primeng/datepicker';
import { MaterialModule } from "../../../../../material.module";
import { localePtBr } from '../../../../../shared/locales/calendar-locale';

@Component({
  selector: 'app-solicitacao-relatorio-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    InputTextModule,
    CalendarModule,
    ButtonModule,
    CardModule,
    ProgressBarModule,
    BreadcrumbModule,
    DividerModule,
    ChipsModule,
    SelectModule,
    SelectButtonModule,
    TooltipModule,
    DatePickerModule,
    MaterialModule
],
  templateUrl: './solicitacao-relatorio-form.component.html',
  styleUrls: ['./solicitacao-relatorio-form.component.scss'],
  providers: [MessageService], // ← use isto se não registrar globalmente
})
export class SolicitacaoRelatorioFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private readonly messageService = inject(MessageService);
  private readonly destroyRef = inject(DestroyRef);

  private solicitacaoRelatorioService = inject(SolicitacaoRelatorioService);

  ptBR = localePtBr;
  tipoDocumento: TipoDocumento[] = [];

  selectedTipoDocumento: TipoDocumento | undefined;

  form = this.fb.group({
    nomeRelatorio: ['', Validators.required],
    tipoDocumento: ['', Validators.required],
    template: [null, Validators.required],
    descricao: [''],
    fonteDados: [null, Validators.required],
    cnpjs: [[] as string[]],
    dataInicial: ['', Validators.required],
    dataFinal: ['', Validators.required],
  });

  loadingTipos = false;
  erroTipos: string | null = null;
  tiposDocumento: TipoDocumento[] = [];
  templates: Template[] = [];
  fontesDados: FonteDados[] = [];
date1: any;
date2: any;
value2: any;
  //templates: Te

  ngOnInit() {
    this.getTipoDocumentoDatas();
    this.getTemplatesDatas();
    this.getFonteDeDadosDatas();
  }

  getTipoDocumentoDatas(): void {
    this.solicitacaoRelatorioService
      .getAllTiposDocumento()            // ← chame o método!
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          if (response?.length) {
            this.tiposDocumento = response;
          }
        },
        error: (err) => {
          console.error(err);
          this.messageService.add({
            severity: 'error',
            summary: 'Erro',
            detail: 'Não foi possível buscar tipos de documento!',
            life: 2500,
          });
        },
      });
  }

  getTemplatesDatas(): void {
    this.solicitacaoRelatorioService
      .getAllTemplates()            // ← chame o método!
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          if (response?.length) {
            this.templates = response;
          }
        },
        error: (err) => {
          console.error(err);
          this.messageService.add({
            severity: 'error',
            summary: 'Erro',
            detail: 'Não foi possível buscar tipos de documento!',
            life: 2500,
          });
        },
      });
  }

   getFonteDeDadosDatas(): void {
    this.solicitacaoRelatorioService
      .getAllFonteDeDados()            // ← chame o método!
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          if (response?.length) {
            this.fontesDados = response;
          }
        },
        error: (err) => {
          console.error(err);
          this.messageService.add({
            severity: 'error',
            summary: 'Erro',
            detail: 'Não foi possível buscar tipos de documento!',
            life: 2500,
          });
        },
      });
  }

  
}
