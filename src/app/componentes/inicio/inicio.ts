import { Component, HostListener, effect, input, signal } from '@angular/core';
import { PERFIL } from '../../dados/perfil';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.html',
  styleUrl: './inicio.css'
})
export class Inicio {

  readonly pronto = input(false);
  readonly perfil = PERFIL;

  readonly mx = signal(0);
  readonly my = signal(0);
  readonly rolagem = signal(0);

  /* ---------- EFEITO DE DIGITAÇÃO ---------- */

  readonly textoCompleto =
    'Do banco de dados à tela do celular. APIs em Java, web em Angular e apps em React Native.';

  readonly digitado = signal('');
  readonly terminouDigitar = signal(false);

  private comecou = false;

  private readonly digitar = effect(() => {

    if (!this.pronto() || this.comecou) {
      return;
    }

    this.comecou = true;

    const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (semMovimento) {
      this.digitado.set(this.textoCompleto);
      this.terminouDigitar.set(true);
      return;
    }

    let i = 0;

    const proxima = () => {
      i++;
      this.digitado.set(this.textoCompleto.slice(0, i));

      if (i < this.textoCompleto.length) {
        const letra = this.textoCompleto[i - 1];
        /* pausa maior depois de ponto e vírgula, como quem digita de verdade */
        const pausa = letra === '.' ? 380 : letra === ',' ? 200 : 28 + Math.random() * 55;
        setTimeout(proxima, pausa);
      } else {
        this.terminouDigitar.set(true);
      }
    };

    setTimeout(proxima, 1300);
  });

  @HostListener('mousemove', ['$event'])
  mover(e: MouseEvent): void {
    this.mx.set((e.clientX / window.innerWidth - 0.5) * 2);
    this.my.set((e.clientY / window.innerHeight - 0.5) * 2);
  }

  @HostListener('window:scroll')
  rolar(): void {
    this.rolagem.set(Math.min(1, window.scrollY / window.innerHeight));
  }
}
