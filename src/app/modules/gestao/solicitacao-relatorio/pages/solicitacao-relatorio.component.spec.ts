import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SolicitacaoRelatorioComponent } from './solicitacao-relatorio.component';

//import { SolicitacaoRelatorioComponent } from '../solicitacao-relatorio.component';

describe('SolicitacaoRelatorioComponent', () => {
  let component: SolicitacaoRelatorioComponent;
  let fixture: ComponentFixture<SolicitacaoRelatorioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SolicitacaoRelatorioComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SolicitacaoRelatorioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
