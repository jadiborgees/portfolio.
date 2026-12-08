import { Component, signal } from '@angular/core';

import { Abertura } from './componentes/abertura/abertura';
import { Cursor } from './componentes/cursor/cursor';
import { Menu } from './componentes/menu/menu';
import { Inicio } from './componentes/inicio/inicio';
import { Sobre } from './componentes/sobre/sobre';
import { Projetos } from './componentes/projetos/projetos';
import { Luz } from './componentes/luz/luz';
import { Trajetoria } from './componentes/trajetoria/trajetoria';
import { Vitrine } from './componentes/vitrine/vitrine';
import { Servicos } from './componentes/servicos/servicos';
import { Contato } from './componentes/contato/contato';

@Component({
  selector: 'app-root',
  imports: [Abertura, Cursor, Menu, Inicio, Sobre, Luz, Trajetoria, Projetos, Vitrine, Servicos, Contato],
  template: `
    <a class="pular" href="#sobre">Pular para o conteúdo</a>

    @if (!abriu()) {
      <app-abertura (terminou)="abriu.set(true)" />
    }

    <app-cursor />
    <app-menu />

    <main>
      <app-inicio [pronto]="abriu()" />
      <app-sobre />
      <app-luz />
      <app-trajetoria />
      <app-projetos />
      <app-vitrine />
      <app-servicos />
      <app-contato />
    </main>
  `,
  styles: `
    .pular {
      position: fixed;
      top: -60px;
      left: 16px;
      z-index: 9600;
      padding: 10px 16px;
      border-radius: 8px;
      background: #fff;
      color: #000;
      transition: top 0.2s;
    }
    .pular:focus {
      top: 16px;
    }
  `
})
export class App {
  readonly abriu = signal(false);
}
