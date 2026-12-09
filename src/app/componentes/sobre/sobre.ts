import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  OnInit,
  signal,
  viewChild
} from '@angular/core';

import { PERFIL } from '../../dados/perfil';

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Tela cheia de redemoinhos em preto e branco (desenhados em canvas)
 * com um card "SOBRE MIM" no centro que cresce conforme a rolagem.
 */
@Component({
  selector: 'app-sobre',
  templateUrl: './sobre.html',
  styleUrl: './sobre.css'
})
export class Sobre implements AfterViewInit, OnInit, OnDestroy {

  readonly perfil = PERFIL;

  /** linguagens e frameworks que eu sei */
  readonly stack = [
    { area: 'Back-end', itens: ['Java 21', 'Spring Boot', 'Spring Security', 'JWT', 'JPA', 'Swagger', 'MySQL'] },
    { area: 'Web', itens: ['Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS'] },
    { area: 'Mobile', itens: ['React Native', 'Expo'] },
    { area: 'Ferramentas', itens: ['Docker', 'Git', 'Figma'] }
  ];
  /* ---------- TERMINAL DIGITANDO ---------- */

  private readonly roteiro = [
    '$ whoami',
    'jadi borges — desenvolvedora fullstack',
    '$ cat stack.txt',
    'java · spring boot · angular · react native',
    '$ ./status',
    'disponível para novos projetos ✓'
  ];

  readonly linhas = signal<string[]>([]);
  private timer = 0;

  ngOnInit(): void {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.linhas.set(this.roteiro);
      return;
    }
    this.digitar(0, 0);
  }

  ngOnDestroy(): void {
    clearTimeout(this.timer);
  }

  private digitar(linha: number, letra: number): void {

    if (linha >= this.roteiro.length) {
      /* espera e recomeça */
      this.timer = window.setTimeout(() => {
        this.linhas.set([]);
        this.digitar(0, 0);
      }, 3200);
      return;
    }

    const texto = this.roteiro[linha];
    const comando = texto.startsWith('$');

    /* respostas aparecem de uma vez; comandos são digitados letra a letra */
    if (!comando) {
      this.linhas.update(l => [...l, texto]);
      this.timer = window.setTimeout(() => this.digitar(linha + 1, 0), 650);
      return;
    }

    const atual = texto.slice(0, letra + 1);
    this.linhas.update(l => {
      const copia = [...l];
      if (letra === 0) {
        copia.push(atual);
      } else {
        copia[copia.length - 1] = atual;
      }
      return copia;
    });

    if (letra + 1 < texto.length) {
      this.timer = window.setTimeout(() => this.digitar(linha, letra + 1), 55 + Math.random() * 70);
    } else {
      this.timer = window.setTimeout(() => this.digitar(linha + 1, 0), 380);
    }
  }

  readonly progresso = signal(0);

  private readonly secao = viewChild.required<ElementRef<HTMLElement>>('secao');
  private readonly tela = viewChild.required<ElementRef<HTMLCanvasElement>>('tela');

  ngAfterViewInit(): void {
    this.desenhar();
  }

  @HostListener('window:resize')
  redimensionar(): void {
    this.desenhar();
  }

  @HostListener('window:scroll')
  rolar(): void {
    const r = this.secao().nativeElement.getBoundingClientRect();
    const total = r.height - window.innerHeight;
    this.progresso.set(Math.min(1, Math.max(0, -r.top / total)));
  }

  private f(a: number, b: number): number {
    const t = Math.min(1, Math.max(0, (this.progresso() - a) / (b - a)));
    return t * t * (3 - 2 * t);
  }

  /** o card cresce de uma janelinha até um painel grande com margens */
  recorte(): string {
    const t = this.f(0.05, 0.38);
    const vw = lerp(26, 92, t);
    const vh = lerp(42, 88, t);
    return `inset(calc(${(100 - vh) / 2}vh) calc(${(100 - vw) / 2}vw) round ${lerp(10, 18, t)}px)`;
  }

  /** "SOBRE MIM" gigante na frente do card: desliza para a esquerda e some */
  titulo(): string {
    const t = this.f(0.06, 0.3);
    return `translateX(${-t * 40}vw)`;
  }
  tituloOpacidade(): number {
    return 1 - this.f(0.16, 0.3);
  }

  /** redemoinhos escurecem enquanto o card abre */
  escurecer(): number {
    return this.f(0.12, 0.38);
  }

  /** frase de cima e "baseada em" aparecem com o painel aberto */
  topo(): number {
    return this.f(0.34, 0.44);
  }

  /** a cena de dentro sobe (a figura vai para cima) e o bloco de baixo entra */
  subida(): number {
    return this.f(0.5, 0.78);
  }

  /* campo de fluxo com redemoinhos, estilo pincelada */
  private desenhar(): void {

    const canvas = this.tela().nativeElement;
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      return;
    }

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = window.innerWidth;
    const h = window.innerHeight;

    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);

    ctx.fillStyle = '#0d0d0d';
    ctx.fillRect(0, 0, w, h);

    const centros = [
      { x: w * 0.2, y: h * 0.25, r: 150, s: 1 },
      { x: w * 0.78, y: h * 0.2, r: 120, s: -1 },
      { x: w * 0.55, y: h * 0.45, r: 200, s: 1 },
      { x: w * 0.12, y: h * 0.7, r: 110, s: -1 },
      { x: w * 0.88, y: h * 0.68, r: 140, s: 1 }
    ];

    const angulo = (x: number, y: number) => {
      let a = Math.sin(x * 0.004) * 1.4 + Math.cos(y * 0.005) * 1.2;
      for (const c of centros) {
        const dx = x - c.x, dy = y - c.y;
        const d = Math.hypot(dx, dy);
        const peso = Math.exp(-(d * d) / (2 * c.r * c.r));
        a = a * (1 - peso) + (Math.atan2(dy, dx) + (Math.PI / 2) * c.s) * peso;
      }
      return a;
    };

    let semente = 7;
    const aleatorio = () => ((semente = (semente * 16807) % 2147483647) / 2147483647);

    const linhas = Math.round((w * h) / 380);

    for (let i = 0; i < linhas; i++) {

      let x = aleatorio() * w;
      let y = aleatorio() * h;

      const brilho = 120 + aleatorio() * 135;
      ctx.strokeStyle = `rgba(${brilho},${brilho},${brilho},${0.25 + aleatorio() * 0.45})`;
      ctx.lineWidth = 0.6 + aleatorio() * 1.6;

      ctx.beginPath();
      ctx.moveTo(x, y);

      const passos = 10 + aleatorio() * 26;

      for (let p = 0; p < passos; p++) {
        const a = angulo(x, y);
        x += Math.cos(a) * 4;
        y += Math.sin(a) * 4;
        ctx.lineTo(x, y);
      }

      ctx.stroke();
    }

    /* luas brilhantes nos centros, como no quadro */
    for (const c of centros.slice(0, 3)) {
      const g = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, 46);
      g.addColorStop(0, 'rgba(255,255,255,0.85)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(c.x, c.y, 46, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}
