import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BreadcrumbModule } from 'primeng/breadcrumb';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { ProgressBarModule } from 'primeng/progressbar';
import { DividerModule } from 'primeng/divider';
import { ChartModule } from 'primeng/chart';

import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);

import { DashboardService } from '../home/service/dashboard.service';
import { StatusTag } from './dashboard-models/status-tag.enum';
import { Router, RouterLink } from '@angular/router';

type ActivityStatus = 'success' | 'pending' | 'info' | 'warning';
type StatusOk = 'OK' | 'ERRO' | 'OFF';

interface StatusSistemaHistoricoPoint {
  timestamp: Date;
  cpu: number; // 0..100
  memoria: number; // 0..100
  api: StatusOk;
  processamento: StatusOk;
  banco: StatusOk;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    //RouterLink,
    BreadcrumbModule,
    CardModule,
    TagModule,
    ProgressBarModule,
    DividerModule,
    ChartModule,
  ],
  templateUrl: './home.component.html',
})
export class HomeComponent implements OnInit, OnDestroy {
  //router: any;

  private router = inject(Router);
  private svc = inject(DashboardService);

  novaSolicitacao(): void {
    this.router.navigate(['/gestao/solicitacao-relatorio']);
  }

  verTickets(): void {
    this.router.navigate(['/gestao/acompanhamento-tickets']);
  }

  gerenciarTemplates(): void {
    this.router.navigate(['/configuracoes/templates']);
  }



  // ======== DADOS DOS GRÁFICOS ========
  recursosData: any; // linha (CPU/Memória)
  recursosOptions: any;

  saudeData: any; // barras empilhadas (OK vs Não OK)
  saudeOptions: any;

  // Histórico em memória (mantém últimos 30 pontos)
  private historico: StatusSistemaHistoricoPoint[] = [];
  private timerId?: any;

  // ============ MOCKS (pode manter) ============
  atividades = [
    {
      titulo: 'Relatório NFe Janeiro 2024',
      descricao: 'Processamento concluído com sucesso',
      tempo: '2 horas atrás',
      status: 'success' as ActivityStatus,
    },
    {
      titulo: 'Análise CT-e Dezembro',
      descricao: 'Novo ticket criado para processamento',
      tempo: '15 min atrás',
      status: 'pending' as ActivityStatus,
    },
    {
      titulo: 'Template NFS-e Básico',
      descricao: 'Template atualizado com novos campos',
      tempo: '1 hora atrás',
      status: 'info' as ActivityStatus,
    },
    {
      titulo: 'Manutenção Programada',
      descricao: 'Sistema será atualizado às 02:00',
      tempo: '3 horas atrás',
      status: 'warning' as ActivityStatus,
    },
  ];

  acoesRapidas = [
    {
      icon: 'pi-plus-circle',
      label: 'Novo Relatório',
      desc: 'Criar nova solicitação de relatório',
      link: '/gestao/solicitacao-relatorio',
    },
    {
      icon: 'pi-list-check',
      label: 'Ver Tickets',
      desc: 'Acompanhar tickets em andamento',
      link: '/suporte/tickets',
    },
    {
      icon: 'pi-sliders-h',
      label: 'Gerenciar Templates',
      desc: 'Gerenciar templates de relatórios',
      link: '/templates',
    },
  ];

  // ==============================================

  ngOnInit(): void {
    // 👉 Se tiver um endpoint/observable real, troque este setInterval por um subscribe.
    // Exemplo:
    // this.svc.historico$?.subscribe(points => {
    //   this.historico = points.slice(-30);
    //   this.buildCharts();
    // });

    // MOCK: gera um novo ponto a cada 10s
    this.timerId = setInterval(() => {
      this.pushRandomPoint();
      this.buildCharts();
    }, 10000);

    // cria alguns pontos iniciais
    for (let i = 5; i >= 0; i--) {
      this.pushRandomPoint(-i * 10); // 10s de intervalo para trás
    }
    this.buildCharts();
  }

  ngOnDestroy(): void {
    if (this.timerId) clearInterval(this.timerId);
  }

  // ======= LÓGICA DOS GRÁFICOS =======

  private buildCharts() {
    const labels = this.historico.map((p) => this.formatLabel(p.timestamp));

    // Linha temporal de CPU/Memória
    this.recursosData = {
      labels,
      datasets: [
        { label: 'CPU (%)', data: this.historico.map((p) => p.cpu) },
        { label: 'Memória (%)', data: this.historico.map((p) => p.memoria) },
      ],
    };

    this.recursosOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: 'bottom' } },
      scales: {
        y: { min: 0, max: 100, ticks: { callback: (v: number) => `${v}%` } },
      },
    };

    // Em cada instante: quantos serviços OK vs Não OK
    const okCounts = this.historico.map((p) => this.countOk(p));
    const notOkCounts = okCounts.map((ok, idx) => 3 - ok); // 3 serviços

    this.saudeData = {
      labels,
      datasets: [
        { label: 'OK', data: okCounts },
        { label: 'Não OK', data: notOkCounts },
      ],
    };

    this.saudeOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: 'bottom' } },
      scales: {
        x: { stacked: true },
        y: { stacked: true, min: 0, max: 3, ticks: { stepSize: 1 } },
      },
    };
  }

  private countOk(p: StatusSistemaHistoricoPoint): number {
    const arr = [p.api, p.processamento, p.banco];
    return arr.filter((s) => s === 'OK').length;
  }

  private formatLabel(d: Date): string {
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const hh = String(d.getHours()).padStart(2, '0');
    const mi = String(d.getMinutes()).padStart(2, '0');
    return `${dd}/${mm} ${hh}:${mi}`;
  }

  // ======= MOCK DE DADOS =======
  private pickStatus(): StatusOk {
    const r = Math.random();
    if (r < 0.8) return 'OK';
    if (r < 0.9) return 'ERRO';
    return 'OFF';
  }

  private pushRandomPoint(offsetSeconds = 0) {
    const now = new Date();
    if (offsetSeconds) now.setSeconds(now.getSeconds() + offsetSeconds);

    const point: StatusSistemaHistoricoPoint = {
      timestamp: new Date(now),
      cpu: Math.round(30 + Math.random() * 60),
      memoria: Math.round(40 + Math.random() * 55),
      api: this.pickStatus(),
      processamento: this.pickStatus(),
      banco: this.pickStatus(),
    };

    this.historico = [...this.historico, point].slice(-30);
  }

  // ======= UTILIDADES QUE VOCÊ JÁ TINHA =======
  tagSeverity(status: ActivityStatus) {
    switch (status) {
      case 'success':
        return 'success';
      case 'pending':
        return 'warning';
      case 'info':
        return 'info';
      case 'warning':
        return 'danger';
      default:
        return 'info';
    }
  }

  tagClass(tag: StatusTag) {
    switch (tag) {
      case StatusTag.success:
        return 'p-tag p-tag-success';
      case StatusTag.pending:
        return 'p-tag p-tag-warning';
      case StatusTag.info:
        return 'p-tag p-tag-info';
      case StatusTag.warning:
        return 'p-tag p-tag-danger';
      default:
        return 'p-tag';
    }
  }

  deltaClass(delta: number) {
    return delta >= 0 ? 'text-green-600' : 'text-red-600';
  }
  trackByIdx(i: number) {
    return i;
  }
}
