import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SolicitacaoRelatorioFormComponent } from './solicitacao-relatorio-form.component';

describe('SolicitacaoRelatorioFormComponent', () => {
  let component: SolicitacaoRelatorioFormComponent;
  let fixture: ComponentFixture<SolicitacaoRelatorioFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SolicitacaoRelatorioFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SolicitacaoRelatorioFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
