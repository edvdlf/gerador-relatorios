import { Component } from '@angular/core';
import { SolicitacaoRelatorioFormComponent } from '../components/solicitacao-relatorio-form/solicitacao-relatorio-form.component';
import { SolicitacaoRelatorioListComponent } from "../components/solicitacao-relatorio-list/solicitacao-relatorio-list.component";
import { Breadcrumb } from "primeng/breadcrumb";
import { AccordionModule } from 'primeng/accordion';


@Component({
  selector: 'app-solicitacao-relatorio',
  standalone: true,
  imports: [
    SolicitacaoRelatorioFormComponent,
    SolicitacaoRelatorioListComponent,
    AccordionModule
],
  templateUrl: './solicitacao-relatorio.component.html',
  styleUrls: ['./solicitacao-relatorio.component.scss']
})
export class SolicitacaoRelatorioComponent {}
