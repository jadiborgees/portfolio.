import { Component } from '@angular/core';

import { Cursor } from './componentes/cursor/cursor';
import { Menu } from './componentes/menu/menu';
import { Inicio } from './componentes/inicio/inicio';
import { Sobre } from './componentes/sobre/sobre';
import { Ferramentas } from './componentes/ferramentas/ferramentas';
import { Projetos } from './componentes/projetos/projetos';
import { Trajetoria } from './componentes/trajetoria/trajetoria';
import { Vitrine } from './componentes/vitrine/vitrine';
import { Servicos } from './componentes/servicos/servicos';
import { Contato } from './componentes/contato/contato';

@Component({
  selector: 'app-root',
  imports: [Cursor, Menu, Inicio, Ferramentas, Sobre, Trajetoria, Projetos, Vitrine, Servicos, Contato],
  template: `
    <a class="pular" href="#sobre">Pular para o conteúdo</a>

    <app-cursor />
    <app-menu />

    <main>
      <app-inicio />
      <app-ferramentas />
      <app-sobre />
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
}
