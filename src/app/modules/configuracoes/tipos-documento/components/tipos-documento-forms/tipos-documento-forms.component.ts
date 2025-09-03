import { DialogModule } from '@angular/cdk/dialog';
import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { TooltipModule } from 'primeng/tooltip';
import { FloatLabelModule } from 'primeng/floatlabel';
import { InputSwitchModule } from 'primeng/inputswitch';
import { Dialog } from "primeng/dialog";
//import { InputTextareaModule } from 'primeng/inputtextarea';



export interface TipoDocumentoFormValue {
  nome: string;
  versao: string;
  descricao?: string | null;
  xsdPath: string;
  ativo: boolean;
}

@Component({
  selector: 'app-tipos-documento-forms',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    DialogModule,
    InputTextModule,
    //InputTextareaModule,
    InputSwitchModule,
    ButtonModule,
    FloatLabelModule,
    TooltipModule,
    Dialog
],
  templateUrl: './tipos-documento-forms.component.html',
  styleUrl: './tipos-documento-forms.component.scss'
})
export class TiposDocumentoFormsComponent {

  @Input() visible = false;

  /** Título do modal. */
  @Input() header = 'Novo Tipo de Documento';

  /** Label do botão principal. */
  @Input() submitLabel = 'Criar';

  /** Desabilita botões durante submit. */
  @Input() loading = false;

  /** Emite quando usuário clica em "Cancelar" ou fecha o modal. */
  @Output() cancel = new EventEmitter<void>();

  /** Emite o payload válido ao clicar em "Criar"/"Salvar". */
  @Output() save = new EventEmitter<TipoDocumentoFormValue>();

  form: FormGroup;

  // helper de foco visual em validação
  submitted = signal(false);

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      nome: ['', [Validators.required, Validators.maxLength(50)]],
      versao: ['', [Validators.required, Validators.maxLength(10)]],
      descricao: [''],
      xsdPath: ['', [Validators.required, Validators.maxLength(255)]],
      ativo: [true],
    });
  }

  get f() {
    return this.form.controls;
  }

  onSubmit() {
    this.submitted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.save.emit(this.form.value as TipoDocumentoFormValue);
  }

  onCancel() {
    this.cancel.emit();
  }
}

