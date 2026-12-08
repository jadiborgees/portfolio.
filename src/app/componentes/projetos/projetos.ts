import {
  Component,
  HostListener,
  OnDestroy,
  computed,
  signal
} from '@angular/core';

import { DecimalPipe } from '@angular/common';

import { PROJETOS, Projeto } from '../../dados/perfil';

/**
 * Carrossel curvo em 3D: os cards ficam numa "parede curva".
 * Arraste, use as setas ou clique num card para trazê-lo ao centro.
 */
@Component({
  selector: 'app-projetos',
  imports: [DecimalPipe],
  templateUrl: './projetos.html',
  styleUrl: './projetos.css'
})
export class Projetos implements OnDestroy {

  readonly projetos = PROJETOS;

  /** posição contínua (permite arrastar "entre" cards) */
  readonly posicao = signal(0);

  readonly ativo = computed(() => {
    const n = this.projetos.length;
    return ((Math.round(this.posicao()) % n) + n) % n;
  });

  readonly atual = computed<Projeto>(() => this.projetos[this.ativo()]);

  /** qual celular está na frente (troca ao clicar) */
  readonly celularFrente = signal(0);

  trocarCelular(
    indiceCard: number,
    tela: number,
    evento: Event
  ): void {

    /* só troca quando o card já está no centro */
    if (indiceCard !== this.ativo() || this.moveu) {
      return;
    }

    evento.stopPropagation();
    this.celularFrente.set(tela);
  }

  private arrastando = false;
  private inicioX = 0;
  private inicioPos = 0;
  private animacao = 0;

  ngOnDestroy(): void {
    cancelAnimationFrame(this.animacao);
  }

  /** estilo de cada card conforme a distância até o centro */
  estilo(indice: number): Record<string, string> {

    const n = this.projetos.length;
    let d = indice - this.posicao();

    /* menor caminho (carrossel infinito) */
    d = ((d % n) + n + n / 2) % n - n / 2;

    const distancia = Math.abs(d);

    /* parede curva suave: só o card central e os vizinhos aparecem,
       os vizinhos levemente virados para o centro */
    const visivel = distancia < 1.6;

    return {
      transform: `translateX(${d * 104}%) translateZ(${distancia * 40}px) rotateY(${d * 22}deg) scale(${1 - Math.min(1, distancia) * 0.06})`,
      opacity: visivel ? String(1 - Math.max(0, distancia - 1) * 1.6) : '0',
      'pointer-events': visivel ? 'auto' : 'none',
      'z-index': String(100 - Math.round(distancia * 10))
    };
  }

  ir(passo: number): void {
    this.animarPara(Math.round(this.posicao()) + passo);
  }

  escolher(indice: number): void {

    if (this.moveu) {
      return;
    }

    const n = this.projetos.length;
    let d = indice - this.posicao();
    d = ((d % n) + n + n / 2) % n - n / 2;

    this.animarPara(this.posicao() + d);
  }

  /* ---------- ARRASTAR ---------- */

  private moveu = false;

  comecar(e: PointerEvent): void {
    this.arrastando = true;
    this.moveu = false;
    this.inicioX = e.clientX;
    this.inicioPos = this.posicao();
    cancelAnimationFrame(this.animacao);
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  }

  mover(e: PointerEvent): void {

    if (!this.arrastando) {
      return;
    }

    const dx = e.clientX - this.inicioX;

    if (Math.abs(dx) > 6) {
      this.moveu = true;
    }

    this.posicao.set(this.inicioPos - dx / 320);
  }

  soltar(): void {

    if (!this.arrastando) {
      return;
    }

    this.arrastando = false;
    this.animarPara(Math.round(this.posicao()));

    setTimeout(() => (this.moveu = false), 50);
  }

  @HostListener('keydown', ['$event'])
  teclado(e: KeyboardEvent): void {
    if (e.key === 'ArrowRight') { this.ir(1); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { this.ir(-1); e.preventDefault(); }
  }

  private animarPara(alvo: number): void {

    cancelAnimationFrame(this.animacao);

    const passo = () => {
      const atual = this.posicao();
      const diff = alvo - atual;

      if (Math.abs(diff) < 0.002) {
        this.posicao.set(alvo);
        return;
      }

      this.posicao.set(atual + diff * 0.14);
      this.animacao = requestAnimationFrame(passo);
    };

    this.animacao = requestAnimationFrame(passo);
  }
}
