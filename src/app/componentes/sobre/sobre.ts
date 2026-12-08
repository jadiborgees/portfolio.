import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  signal,
  viewChild
} from '@angular/core';

import { PERFIL } from '../../dados/perfil';

/**
 * Tela cheia de redemoinhos em preto e branco (desenhados em canvas)
 * com um card "SOBRE MIM" no centro que cresce conforme a rolagem.
 */
@Component({
  selector: 'app-sobre',
  templateUrl: './sobre.html',
  styleUrl: './sobre.css'
})
export class Sobre implements AfterViewInit {

  readonly perfil = PERFIL;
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

  /** recorte do card: começa um retângulo em pé no centro e abre até a tela cheia */
  recorte(): string {
    const p = Math.min(1, this.progresso() / 0.55);
    const suave = p * p * (3 - 2 * p);
    const largura = 24 + suave * 76;   /* vw */
    const altura = 62 + suave * 38;    /* vh */
    const raio = (1 - suave) * 14;
    return `inset(${(100 - altura) / 2}vh ${(100 - largura) / 2}vw round ${raio}px)`;
  }

  /** texto aparece na segunda metade da rolagem */
  textoVisivel(): number {
    return Math.min(1, Math.max(0, (this.progresso() - 0.5) / 0.25));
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
