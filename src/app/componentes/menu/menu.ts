import { Component, signal } from '@angular/core';
import { PERFIL } from '../../dados/perfil';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.html',
  styleUrl: './menu.css'
})
export class Menu {

  readonly perfil = PERFIL;
  readonly aberto = signal(false);
  readonly hora = signal(this.horaSaoPaulo());

  readonly links = [
    { rotulo: 'Home', ancora: '#inicio' },
    { rotulo: 'Sobre', ancora: '#sobre' },
    { rotulo: 'Trajetória', ancora: '#trajetoria' },
    { rotulo: 'Projetos', ancora: '#projetos' },
    { rotulo: 'Serviços', ancora: '#servicos' },
    { rotulo: 'Contato', ancora: '#contato' }
  ];

  constructor() {
    setInterval(() => this.hora.set(this.horaSaoPaulo()), 30000);
  }

  alternar(): void {
    this.aberto.update(v => !v);
    document.body.style.overflow = this.aberto() ? 'hidden' : '';
  }

  fechar(): void {
    this.aberto.set(false);
    document.body.style.overflow = '';
  }

  private horaSaoPaulo(): string {
    return new Intl.DateTimeFormat('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'America/Sao_Paulo'
    }).format(new Date());
  }
}
