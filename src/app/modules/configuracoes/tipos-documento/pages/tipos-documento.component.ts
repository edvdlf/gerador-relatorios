import { Component } from '@angular/core';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { TiposDocumentoKpisComponent } from '../components/tipos-documento-kpis/tipos-documento-kpis.component';
import { TiposDocumentoTableComponent } from '../components/tipos-documento-table/tipos-documento-table.component';
import { Button } from 'primeng/button';
import { TipoDocumentoFormValue, TiposDocumentoFormsComponent } from '../components/tipos-documento-forms/tipos-documento-forms.component';

@Component({
  selector: 'app-tipos-documento',
  imports: [
    BreadcrumbModule,
    TiposDocumentoKpisComponent,
    TiposDocumentoTableComponent,
    Button,
    TiposDocumentoFormsComponent,
  ],
  templateUrl: './tipos-documento.component.html',
  styleUrl: './tipos-documento.component.scss',
})
export class TiposDocumentoComponent {

  // pai.component.ts
novo = false;
criar(payload: TipoDocumentoFormValue) {
  // chamar service / salvar
  this.novo = false;
}



  onNovoTipo() {
    
  }
}
