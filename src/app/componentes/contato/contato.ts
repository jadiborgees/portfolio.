import { Component, signal } from '@angular/core';
import { PERFIL } from '../../dados/perfil';
import { Revelar } from '../../diretivas/revelar';

@Component({
  selector: 'app-contato',
  imports: [Revelar],
  templateUrl: './contato.html',
  styleUrl: './contato.css'
})
export class Contato {

  readonly perfil = PERFIL;
  readonly ano = new Date().getFullYear();
  readonly copiado = signal(false);

  readonly destino = PERFIL.email
    ? 'mailto:' + PERFIL.email
    : PERFIL.linkedin;

  async copiarEmail(): Promise<void> {
    if (!PERFIL.email) {
      return;
    }
    try {
      await navigator.clipboard.writeText(PERFIL.email);
      this.copiado.set(true);
      setTimeout(() => this.copiado.set(false), 2000);
    } catch {
      /* navegador sem permissão: o link mailto continua funcionando */
    }
  }

  topo(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
