import { Component, HostListener, OnDestroy, OnInit, signal } from '@angular/core';
import { PERFIL } from '../../dados/perfil';

interface Caixa {
  /** posição/tamanho em % da tela */
  x: number; y: number; w: number; h: number;
  /** bloco cinza de "placeholder" */
  cheia?: boolean;
  atraso: number;
}

interface Ponteiro {
  x: number; y: number;
  giro: number;
  atraso: number;
}

const N_PONTEIROS = 12;

/**
 * Abertura como no reel "portfólio feito por agents", em preto e branco:
 *  0. vários cursores giram em volta de um ponto no centro;
 *  1. eles "desenham" o site: caixas de wireframe com alças e medidas;
 *  2. o conteúdo entra nas caixas: "Olá, eu sou JADI", PORTFÓLIO gigante, a foto;
 *  3. as linhas somem e os cursores vão embora.
 */
@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.html',
  styleUrl: './inicio.css'
})
export class Inicio implements OnInit, OnDestroy {

  readonly perfil = PERFIL;

  /** 0 enxame · 1 wireframe · 2 conteúdo · 3 pronto */
  readonly fase = signal(0);

  readonly mx = signal(0);
  readonly my = signal(0);
  readonly rolagem = signal(0);

  readonly caixas: Caixa[] = [
    { x: 4.5, y: 15, w: 20, h: 6, atraso: 0 },              /* cargo */
    { x: 33, y: 20, w: 34, h: 80, atraso: 0.12 },           /* foto */
    { x: 4.5, y: 21, w: 91, h: 27, atraso: 0.24 },          /* PORTFÓLIO */
    { x: 4.5, y: 62, w: 26, h: 18, cheia: true, atraso: 0.36 }, /* nome */
    { x: 4.5, y: 82, w: 24, h: 8, atraso: 0.46 },           /* texto */
    { x: 78, y: 15, w: 17.5, h: 4, atraso: 0.18 },          /* disponível */
    { x: 84, y: 58, w: 11.5, h: 24, cheia: true, atraso: 0.4 }, /* números */
    { x: 0, y: 21, w: 100, h: 0, atraso: 0.05 },            /* guia horizontal */
    { x: 50, y: 10, w: 0, h: 90, atraso: 0.08 }             /* guia vertical */
  ];

  readonly ponteiros = signal<Ponteiro[]>([]);

  readonly numeros = [
    { valor: '4', rotulo: 'projetos no portfólio' },
    { valor: '3', rotulo: 'frentes: back, web e mobile' },
    { valor: `'${String(new Date().getFullYear()).slice(2)}`, rotulo: 'disponível para projetos' }
  ];

  private timers: number[] = [];
  private girar = 0;

  ngOnInit(): void {

    const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (semMovimento) {
      this.fase.set(3);
      return;
    }

    /* fase 0: enxame girando em volta do centro */
    const t0 = performance.now();
    const enxame = () => {
      const t = (performance.now() - t0) / 1000;
      this.ponteiros.set(Array.from({ length: N_PONTEIROS }, (_, i) => {
        const a = (i / N_PONTEIROS) * Math.PI * 2 + t * (1.4 + (i % 3) * 0.25);
        const r = (14 - Math.min(t, 1.2) * 8) * (0.7 + (i % 4) * 0.15);
        return { x: 50 + Math.cos(a) * r * 0.62, y: 52 + Math.sin(a) * r, giro: (i * 37) % 30 - 15, atraso: 0 };
      }));
      if (this.fase() === 0) {
        this.girar = requestAnimationFrame(enxame);
      }
    };
    this.girar = requestAnimationFrame(enxame);

    /* fase 1: cada cursor vai para o canto de uma caixa */
    this.depois(1400, () => {
      this.fase.set(1);
      cancelAnimationFrame(this.girar);
      this.ponteiros.set(Array.from({ length: N_PONTEIROS }, (_, i) => {
        const c = this.caixas[i % 7];
        const canto = i >= 7;
        return {
          x: c.x + (canto ? c.w : c.w * 0.9),
          y: c.y + (canto ? 0 : c.h),
          giro: 0,
          atraso: i * 0.05
        };
      }));
    });

    /* fase 2: conteúdo entra; cursores passeiam pelo conteúdo */
    this.depois(3000, () => {
      this.fase.set(2);
      this.espalhar();
    });
    this.depois(3900, () => this.espalhar());

    /* fase 3: linhas somem, cursores saem pela borda */
    this.depois(4900, () => {
      this.fase.set(3);
      this.ponteiros.set(this.ponteiros().map((p, i) => ({
        x: p.x < 50 ? -6 : 106,
        y: p.y + (i % 2 ? 10 : -10),
        giro: 0,
        atraso: i * 0.04
      })));
    });
  }

  ngOnDestroy(): void {
    this.timers.forEach(t => clearTimeout(t));
    cancelAnimationFrame(this.girar);
  }

  private espalhar(): void {
    const alvos = [
      [14, 18], [22, 66], [11, 86], [46, 28], [58, 40], [80, 17],
      [88, 62], [90, 76], [30, 46], [70, 50], [50, 70], [18, 74]
    ];
    this.ponteiros.set(alvos.map(([x, y], i) => ({
      x: x + (Math.random() - 0.5) * 4,
      y: y + (Math.random() - 0.5) * 4,
      giro: 0,
      atraso: i * 0.03
    })));
  }

  private depois(ms: number, fn: () => void): void {
    this.timers.push(window.setTimeout(fn, ms));
  }

  medida(c: Caixa): string {
    return `${Math.round(c.w * 14.4)} × ${Math.round(c.h * 8.6)}`;
  }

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
