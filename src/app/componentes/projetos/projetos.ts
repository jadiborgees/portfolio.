import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  NgZone,
  OnDestroy,
  computed,
  signal
} from '@angular/core';

import { NgTemplateOutlet } from '@angular/common';

import { PROJETOS, Projeto } from '../../dados/perfil';

interface Fatia {
  transform: string;
  opacity: number;
  /** deslocamento do conteúdo dentro da fatia (px) */
  conteudo: number;
}

interface Vaga {
  chave: number;
  projeto: Projeto;
  indice: number;
  fatias: Fatia[];
}

const FATIAS = 14;          /* cada card é cortado em tiras verticais para poder "dobrar" */
const VAGAS = 3;            /* cards de cada lado do centro */

/**
 * Faixa de projetos igual ao reel:
 *  - a seção fica presa na tela e a ROLAGEM move a faixa (para frente e para trás);
 *  - o trecho do centro é reto e, dos lados, a faixa se curva na direção de quem olha,
 *    como uma fita dobrando (cada card dobra de verdade, tira por tira);
 *  - o movimento tem inércia e, quanto mais rápido, mais aparece a aberração de cor.
 */
@Component({
  selector: 'app-projetos',
  imports: [NgTemplateOutlet],
  templateUrl: './projetos.html',
  styleUrl: './projetos.css'
})
export class Projetos implements AfterViewInit, OnDestroy {

  constructor(
    private readonly host: ElementRef<HTMLElement>,
    private readonly zona: NgZone
  ) {}

  readonly projetos = PROJETOS;
  readonly fatiasIdx = Array.from({ length: FATIAS }, (_, i) => i);

  /** posição suavizada (em cards) */
  readonly posicao = signal(0);
  /** entrada: 0 = card pequeno sozinho, 1 = faixa completa */
  readonly entrada = signal(0);
  /** velocidade (para a aberração de cor) */
  readonly tremor = signal(0);

  readonly largura = signal(560);
  readonly altura = signal(340);

  readonly ativo = computed(() => {
    const n = this.projetos.length;
    return ((Math.round(this.posicao()) % n) + n) % n;
  });

  readonly atual = computed(() => this.projetos[this.ativo()]);

  readonly vagas = computed<Vaga[]>(() => {
    const pos = this.posicao();
    const base = Math.round(pos);
    const n = this.projetos.length;
    const W = this.largura();
    const gap = W * 0.03;
    const passo = W + gap;
    const plano = W / 2 + gap * 0.5;     /* trecho reto no meio */
    const raio = W * 0.62;               /* raio da dobra */
    const fW = W / FATIAS;
    const e = this.entrada();

    const lista: Vaga[] = [];

    for (let k = base - VAGAS; k <= base + VAGAS; k++) {

      const d = k - pos;
      const indice = ((k % n) + n) % n;

      /* na entrada, os vizinhos aparecem depois do card do centro */
      const visEntrada = Math.abs(d) < 0.5 ? 1 : Math.max(0, Math.min(1, e * 2 - 0.6));

      const fatias: Fatia[] = this.fatiasIdx.map(j => {

        const s = d * passo + (j + 0.5 - FATIAS / 2) * fW;
        const lado = Math.sign(s);
        const fora = Math.abs(s) - plano;

        let x = s;
        let z = 0;
        let rot = 0;

        if (fora > 0) {
          const a = Math.min(fora / raio, 1.75);
          x = lado * (plano + Math.sin(a) * raio);
          z = (1 - Math.cos(a)) * raio;
          rot = -lado * a * 180 / Math.PI;
        }

        /* some quando a dobra já passou do lado de quem olha */
        const opacidade = (fora / raio > 1.6 ? 0 : 1) * visEntrada;

        return {
          transform: `translate3d(${x - fW / 2}px, 0, ${z}px) rotateY(${rot}deg)`,
          opacity: opacidade,
          conteudo: -j * fW
        };
      });

      lista.push({ chave: k, projeto: this.projetos[indice], indice, fatias });
    }

    return lista;
  });

  /* ---------- ROLAGEM → POSIÇÃO (com inércia) ---------- */

  private alvo = 0;
  private extra = 0;          /* arrastar / setas somam aqui */
  private loop = 0;

  ngAfterViewInit(): void {
    this.medir();
    this.calcularAlvo();
    this.posicao.set(this.alvo);

    this.zona.runOutsideAngular(() => {
      const quadro = () => {
        const atual = this.posicao();
        const diff = this.alvo + this.extra - atual;
        const novo = Math.abs(diff) < 0.0005 ? this.alvo + this.extra : atual + diff * 0.09;
        const v = Math.abs(novo - atual);

        if (novo !== atual || this.tremor() > 0) {
          this.zona.run(() => {
            this.posicao.set(novo);
            this.tremor.set(Math.min(1, v * 12));
          });
        }
        this.loop = requestAnimationFrame(quadro);
      };
      this.loop = requestAnimationFrame(quadro);
    });
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.loop);
  }

  @HostListener('window:resize')
  medir(): void {
    const palco = this.host.nativeElement.querySelector('.palco') as HTMLElement | null;
    if (!palco) {
      return;
    }
    const W = Math.min(window.innerWidth * (window.innerWidth < 760 ? 0.74 : 0.42), 760);
    this.largura.set(W);
    this.altura.set(W / 1.72);
  }

  @HostListener('window:scroll')
  calcularAlvo(): void {

    const secao = this.host.nativeElement.querySelector('.projetos__trilho') as HTMLElement | null;
    if (!secao) {
      return;
    }

    const caixa = secao.getBoundingClientRect();
    const percurso = secao.offsetHeight - window.innerHeight;
    const p = Math.min(1, Math.max(0, -caixa.top / percurso));

    /* 0 → 0.15: entrada (card cresce, vizinhos aparecem);
       0.15 → 1: a faixa corre por todos os projetos */
    this.entrada.set(Math.min(1, p / 0.15));
    const corrida = Math.max(0, (p - 0.15) / 0.85);
    this.alvo = corrida * (this.projetos.length - 1 + 0.999);
  }

  /** escala do card do centro durante a entrada */
  readonly escalaEntrada = computed(() => 0.62 + this.entrada() * 0.38);

  /* ---------- SETAS / CLIQUE / ARRASTAR ---------- */

  ir(passo: number): void {
    this.extra += passo;
  }

  escolher(indiceVaga: number): void {
    if (this.moveu) {
      return;
    }
    this.extra += Math.round(indiceVaga - this.posicao());
  }

  private arrastando = false;
  private moveu = false;
  private inicioX = 0;
  private inicioExtra = 0;

  comecar(e: PointerEvent): void {
    this.arrastando = true;
    this.moveu = false;
    this.inicioX = e.clientX;
    this.inicioExtra = this.extra;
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
    this.extra = this.inicioExtra - dx / (this.largura() * 0.9);
  }

  soltar(): void {
    if (!this.arrastando) {
      return;
    }
    this.arrastando = false;
    /* encaixa no card mais próximo */
    const total = this.alvo + this.extra;
    this.extra += Math.round(total) - total;
    setTimeout(() => (this.moveu = false), 50);
  }

  @HostListener('keydown', ['$event'])
  teclado(e: KeyboardEvent): void {
    if (e.key === 'ArrowRight') { this.ir(1); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { this.ir(-1); e.preventDefault(); }
  }
}
