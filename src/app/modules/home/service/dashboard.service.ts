import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { AcaoRapida,  Atividade,  DashboardResumo, StatusSistema } from '../dashboard-models';
import { StatusTag } from '../dashboard-models/status-tag.enum';


@Injectable({ providedIn: 'root' })
export class DashboardService {

  getResumo(): Observable<DashboardResumo> {
    const mock: DashboardResumo = {
      totalRelatorios: 1247,
      deltaTotalRelatorios: 12,
      ticketsAtivos: 23,
      deltaTicketsAtivos: 3,
      concluidosHoje: 89,
      deltaConcluidosHoje: 18,
      tempoMedioMin: 2.4,
      deltaTempoMedio: -15
    };
    return of(mock).pipe(delay(300));
  }

  getAtividadesRecentes(): Observable<Atividade[]> {
  const mock: Atividade[] = [
    {
      titulo: 'Relatório NFe Janeiro 2024',
      descricao: 'Processamento concluído com sucesso',
      quando: '2 min atrás',
      status: StatusTag.success
    },
    {
      titulo: 'Análise CTe Dezembro',
      descricao: 'Novo ticket criado para processamento',
      quando: '15 min atrás',
      status: StatusTag.pending
    },
    {
      titulo: 'Template NFSe Básico',
      descricao: 'Template atualizado com novos campos',
      quando: '1 hora atrás',
      status: StatusTag.info
    },
    {
      titulo: 'Manutenção Programada',
      descricao: 'Sistema será atualizado às 02:00',
      quando: '2 horas atrás',
      status: StatusTag.warning
    },
  ];
  return of(mock).pipe(delay(400));
}


  getAcoesRapidas(): Observable<AcaoRapida[]> {
    const mock: AcaoRapida[] = [
      { id: 'novo',      titulo: 'Novo Relatório',    descricao: 'Criar nova solicitação de relatório', rota: '/gestao/solicitacao-relatorio', icon: 'pi pi-plus-circle' },
      { id: 'tickets',   titulo: 'Ver Tickets',       descricao: 'Acompanhar tickets em andamento',     rota: '/acompanhamento/tickets',        icon: 'pi pi-list-check' },
      { id: 'templates', titulo: 'Gerenciar Templates', descricao: 'Gerenciar templates de relatórios', rota: '/config/templates',              icon: 'pi pi-sliders-h' },
    ];
    return of(mock).pipe(delay(300));
  }

  getStatusSistema(): Observable<StatusSistema> {
    const mock: StatusSistema = {
      apiPrincipal: 'Online',
      processamento: 'Normal',
      baseDados: 'Conectado',
      usoCpuPct: 23,
      usoMemoriaPct: 67
    };
    return of(mock).pipe(delay(250));
  }
}
