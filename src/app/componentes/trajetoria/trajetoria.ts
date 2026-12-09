import {
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  computed,
  signal
} from '@angular/core';

import { TRAJETORIA } from '../../dados/perfil';

/**
 * Trajetória em faixa horizontal (como no reel):
 * a seção fica presa na tela e, ao rolar, os painéis correm da direita
 * para a esquerda. O texto gigante do fundo corre mais devagar (parallax)
 * e os títulos "tremem" (glitch RGB) enquanto estão em movimento.
 */
@Component({
  selector: 'app-trajetoria',
  templateUrl: './trajetoria.html',
  styleUrl: './trajetoria.css'
})
export class Trajetoria implements OnDestroy {

  constructor(private readonly host: ElementRef<HTMLElement>) {}

  readonly abas = TRAJETORIA;

  /** 0 → 1 ao longo da seção */
  readonly progresso = signal(0);

  /** intensidade do glitch (velocidade da rolagem) */
  readonly tremor = signal(0);

  /** painéis = abertura + um por área */
  readonly totalPaineis = this.abas.length + 1;

  readonly deslocamento = computed(
    () => -this.progresso() * (this.totalPaineis - 1) * 100
  );

  readonly ativo = computed(
    () => Math.round(this.progresso() * (this.totalPaineis - 1))
  );

  readonly fundo = this.abas.map(a => a.fundo[0]).join(' · ');

  private ultimoY = 0;
  private quadro = 0;

  ngOnDestroy(): void {
    cancelAnimationFrame(this.quadro);
  }

  @HostListener('window:scroll')
  @HostListener('window:resize')
  rolar(): void {

    const secao = this.host.nativeElement.querySelector('section') as HTMLElement;
    const caixa = secao.getBoundingClientRect();
    const percurso = secao.offsetHeight - window.innerHeight;

    const p = Math.min(1, Math.max(0, -caixa.top / percurso));
    this.progresso.set(p);

    const v = Math.abs(window.scrollY - this.ultimoY);
    this.ultimoY = window.scrollY;
    this.tremor.set(Math.min(1, v / 40));

    /* o tremor vai sumindo quando a rolagem para */
    cancelAnimationFrame(this.quadro);
    const acalmar = () => {
      const t = this.tremor() * 0.85;
      this.tremor.set(t < 0.02 ? 0 : t);
      if (t >= 0.02) {
        this.quadro = requestAnimationFrame(acalmar);
      }
    };
    this.quadro = requestAnimationFrame(acalmar);
  }

  /** distância (em painéis) de cada painel até o centro da tela */
  distancia(i: number): number {
    return i - this.progresso() * (this.totalPaineis - 1);
  }
}
