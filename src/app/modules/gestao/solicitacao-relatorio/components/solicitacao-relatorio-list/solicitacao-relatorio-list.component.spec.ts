import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SolicitacaoRelatorioListComponent } from './solicitacao-relatorio-list.component';

describe('SolicitacaoRelatorioListComponent', () => {
  let component: SolicitacaoRelatorioListComponent;
  let fixture: ComponentFixture<SolicitacaoRelatorioListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SolicitacaoRelatorioListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SolicitacaoRelatorioListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
