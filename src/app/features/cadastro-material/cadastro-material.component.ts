import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

// Angular Material (standalone imports)
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule }      from '@angular/material/input';
import { MatSelectModule }     from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule }     from '@angular/material/button';
import { MatCardModule }       from '@angular/material/card';

interface Food {
  value: string;
  viewValue: string;
}

@Component({
  selector: 'app-cadastro-material',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule, MatInputModule, MatSelectModule,
    MatDatepickerModule, MatNativeDateModule,
    MatButtonModule, MatCardModule
  ],
  templateUrl: './cadastro-material.component.html',
  styleUrls: ['./cadastro-material.component.scss']
})
export class CadastroMaterialComponent {
  private fb = inject(FormBuilder);

  country: Food[] = [
    { value: 'steak-0', viewValue: 'USA' },
    { value: 'pizza-1', viewValue: 'India' },
    { value: 'tacos-2', viewValue: 'France' },
    { value: 'tacos-3', viewValue: 'UK' },
  ];

  selectedCountry = this.country[2].value;

  city: Food[] = [
    { value: 'steak-0', viewValue: 'Mexico' },
    { value: 'pizza-1', viewValue: 'Mumbai' },
    { value: 'tacos-2', viewValue: 'Tokyo' },
    { value: 'tacos-3', viewValue: 'New York' },
  ];

  selectedCity = this.city[1].value;

  state: Food[] = [
    { value: 'steak-0', viewValue: 'Cuba' },
    { value: 'pizza-1', viewValue: 'Djibouti' },
    { value: 'tacos-2', viewValue: 'Bulgaria' },
    { value: 'tacos-3', viewValue: 'Cabo Verde' },
  ];

  selectedState = this.state[3].value;



  tipos = [
    { label: 'NFe V4.0',  value: 'NFE40' },
    { label: 'CTe V4.0',  value: 'CTE40' },
    { label: 'NFSe V4.0', value: 'NFSE40' },
  ];

  form = this.fb.group({
    nome:   ['', [Validators.required, Validators.minLength(3)]],
    email:  ['', [Validators.required, Validators.email]],
    tipo:   [null, Validators.required],
    inicio: [null, Validators.required]
  });

  salvar() {
    if (this.form.valid) {
      console.log('Payload:', this.form.value);
    }
  }

  resetar() { this.form.reset(); }
}
