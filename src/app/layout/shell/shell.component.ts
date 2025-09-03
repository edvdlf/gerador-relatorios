import { Component, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet, NavigationEnd } from '@angular/router';
import { NgFor, NgIf, NgClass } from '@angular/common';
import { filter, Subscription } from 'rxjs';
import { MenuService } from '../../core/services/menu.service';
import { MenuItem } from '../../core/models/menu.model';
import { FooterComponent } from "../footer/footer.component";
import { BreadcrumbComponent } from '../../shared/breadcrumb/breadcrumb.component';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, NgFor, NgIf, NgClass, FooterComponent, BreadcrumbComponent],
  templateUrl: './shell.component.html',
  styleUrls: ['./shell.component.scss'],
})
export class ShellComponent implements OnInit, OnDestroy {
  private router = inject(Router);
  private menu = inject(MenuService);

  collapsed = false;
  toggle() { this.collapsed = !this.collapsed; }

  // itens de menu
  items: MenuItem[] = this.menu.items();

  // mapa de abertos por id (para submenus)
  open = signal<Record<string, boolean>>({});

  private sub?: Subscription;

  ngOnInit() {
    // inicia "fechado"
    const init: Record<string, boolean> = {};
    this.items.forEach(i => { if (i.children?.length) init[i.id] = false; });
    this.open.set(init);

    // expande automaticamente o pai da rota ativa
    this.sub = this.router.events.pipe(filter(e => e instanceof NavigationEnd))
      .subscribe(() => this.expandCurrentParent());
    this.expandCurrentParent(); // primeira carga
  }

  ngOnDestroy() { this.sub?.unsubscribe(); }

  trackById = (_: number, it: MenuItem) => it.id;

  toggleSection(id: string) {
    const o = { ...this.open() };
    o[id] = !o[id];
    this.open.set(o);
  }

  private expandCurrentParent() {
    const url = this.router.url;
    const next = { ...this.open() };
    this.items.forEach(p => {
      if (!p.children?.length) return;
      next[p.id] = !!p.children.find(c => !!c.route && url.startsWith(c.route!));
    });
    this.open.set(next);
  }
}
