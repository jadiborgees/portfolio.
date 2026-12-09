import {
  Component,
  ElementRef,
  HostListener,
  computed,
  signal
} from '@angular/core';

interface ItemVitrine {
  imagem: string;
  nome: string;
}

const ITENS: ItemVitrine[] = [
  { imagem: '/projetos/petvitaliz-web-claro-site.jpg', nome: 'PetVitaliz Web' },
  { imagem: '/projetos/cintra-beauty-site.jpg', nome: 'Elegance Cintra' },
  { imagem: '/projetos/app-1-inicio.jpg', nome: 'PetVitaliz App' },
  { imagem: '/projetos/biblioteca-site.jpg', nome: 'Biblioteca' },
  { imagem: '/projetos/petvitaliz-web-site.jpg', nome: 'PetVitaliz Dark' },
  { imagem: '/projetos/cintra-2-asad-site.jpg', nome: 'Cintra Editorial' }
];

/* fases da rolagem (0 → 1) */
const FIM_ANEL = 0.22;     /* hexágono girando */
const FIM_JUNTA = 0.34;    /* cards se juntam no centro */

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const suave = (t: number) => t * t * (3 - 2 * t);
const faixa = (p: number, a: number, b: number) => Math.min(1, Math.max(0, (p - a) / (b - a)));

/**
 * Vitrine igual ao reel:
 *  1. seis telas formando um HEXÁGONO (cada tela é um lado), "PROJETOS '26" no meio,
 *     girando com a rolagem;
 *  2. o hexágono se fecha e as telas se empilham no centro;
 *  3. vira um TAMBOR vertical: a cada rolagem a tela da frente gira para cima
 *     e a próxima sobe de baixo; nome à esquerda e lista à direita acompanham.
 */
@Component({
  selector: 'app-vitrine',
  template: `
    <section class="vitrine secao-clara" aria-label="Vitrine de projetos" [style.height.vh]="ITENS_TOTAL * 75 + 160">
      <div class="vitrine__fixa">

        <p class="vitrine__titulo">Landing pages</p>

        <!-- nome do projeto à esquerda (fase do tambor) -->
        <p class="vitrine__nome" [style.opacity]="tambor()">{{ itens[ativo()].nome }}</p>

        <!-- lista à direita -->
        <ol class="vitrine__lista">
          @for (item of itens; track item.imagem; let i = $index) {
            <li [class.ativo]="i === ativo()">{{ item.nome }}</li>
          }
        </ol>

        <p class="vitrine__dica" [style.opacity]="tambor()">↓ Role para percorrer</p>

        <div class="vitrine__palco">

          <div class="vitrine__centro" [style.opacity]="1 - juntar()">
            <strong>Projetos '{{ ano }}</strong>
          </div>

          @for (item of itens; track item.imagem; let i = $index) {
            <a
              href="#projetos"
              class="vitrine__item"
              [style.transform]="transformar(i)"
              [style.opacity]="opacidade(i)"
              [style.z-index]="camada(i)"
              [attr.aria-label]="item.nome"
            >
              <img [src]="item.imagem" [alt]="item.nome" loading="lazy" draggable="false">
              <span class="vitrine__rotulo">{{ item.nome }}</span>
            </a>
          }
        </div>

      </div>
    </section>
  `,
  styles: `
    .vitrine {
      position: relative;
    }

    .vitrine__fixa {
      position: sticky;
      top: 0;

      height: 100vh;

      overflow: hidden;
    }

    .vitrine__titulo {
      position: absolute;
      top: 64px;
      left: clamp(20px, 4.5vw, 80px);

      font-family: var(--fonte-display);
      font-size: clamp(1.4rem, 2.6vw, 2.4rem);
      font-weight: 600;
      letter-spacing: -0.02em;
      text-transform: uppercase;
    }

    .vitrine__nome {
      position: absolute;
      top: 50%;
      left: clamp(20px, 4.5vw, 80px);

      translate: 0 -50%;

      font-family: var(--fonte-display);
      font-size: clamp(0.9rem, 1.2vw, 1.15rem);
      font-weight: 500;
      text-transform: uppercase;

      transition: opacity 0.3s;
    }

    .vitrine__lista {
      position: absolute;
      top: 50%;
      right: clamp(20px, 4.5vw, 80px);
      z-index: 5;

      translate: 0 -50%;

      list-style: none;

      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 4px;

      font-family: var(--fonte-mono);
      font-size: 0.7rem;
    }

    .vitrine__lista li {
      color: #a3a3a3;

      transition: color 0.3s;
    }

    .vitrine__lista li.ativo {
      color: #111;
      font-weight: 700;
      text-decoration: underline;
      text-underline-offset: 3px;
    }

    .vitrine__dica {
      position: absolute;
      bottom: 40px;
      left: 50%;
      z-index: 5;

      translate: -50% 0;

      padding: 4px 10px;

      background: #fff;
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.08);

      font-family: var(--fonte-mono);
      font-size: 0.62rem;
      letter-spacing: 0.1em;
      text-transform: uppercase;

      transition: opacity 0.3s;
    }

    .vitrine__palco {
      --w: clamp(170px, 19vw, 290px);

      position: absolute;
      inset: 0;

      perspective: 1400px;
    }

    .vitrine__centro {
      position: absolute;
      top: 50%;
      left: 50%;

      translate: -50% -50%;

      pointer-events: none;
    }

    .vitrine__centro strong {
      font-family: var(--fonte-display);
      font-size: clamp(0.8rem, 1.1vw, 1rem);
      font-weight: 600;
      text-transform: uppercase;
      white-space: nowrap;
    }

    .vitrine__item {
      position: absolute;
      top: 50%;
      left: 50%;

      width: var(--w);
      aspect-ratio: 16 / 10;
      margin: calc(var(--w) * -0.3125) 0 0 calc(var(--w) * -0.5);

      background: #ddd;
      border-radius: 4px;
      /* espessura da placa (borda de baixo) + sombra */
      box-shadow:
        0 1px 0 #c9c9c6,
        0 2px 0 #c3c3c0,
        0 3px 0 #bdbdba,
        0 4px 0 #b7b7b4,
        0 5px 0 #b1b1ae,
        0 22px 36px rgba(0, 0, 0, 0.16);

      backface-visibility: hidden;
      will-change: transform;
    }

    .vitrine__item img {
      display: block;
      border-radius: 4px;

      width: 100%;
      height: 100%;

      object-fit: cover;
      object-position: top;

      filter: grayscale(1) contrast(1.05);

      transition: filter 0.5s;
    }

    .vitrine__item:hover img {
      filter: none;
    }

    .vitrine__rotulo {
      position: absolute;
      left: 8px;
      bottom: 6px;

      padding: 2px 5px;

      background: rgba(0, 0, 0, 0.55);
      color: #fff;

      font-family: var(--fonte-mono);
      font-size: 0.48rem;
      font-weight: 700;
    }

    @media (max-width: 760px) {
      .vitrine__palco {
        --w: 25vw;
      }
      .vitrine__lista {
        top: auto;
        bottom: 40px;
        translate: none;
      }
      .vitrine__nome {
        display: none;
      }
    }
  `
})
export class Vitrine {

  constructor(private readonly host: ElementRef<HTMLElement>) {}

  readonly ano = String(new Date().getFullYear()).slice(2);
  readonly itens = ITENS;
  readonly ITENS_TOTAL = ITENS.length;

  readonly progresso = signal(0);
  private alvo = 0;
  private rodando = false;
  readonly largura = signal(260);

  /** 0 → 1 enquanto os cards se juntam */
  readonly juntar = computed(() => suave(faixa(this.progresso(), FIM_ANEL, FIM_JUNTA)));

  /** 1 quando o tambor está ativo */
  readonly tambor = computed(() => (this.progresso() >= FIM_JUNTA ? 1 : 0));

  /** posição do tambor (0 … n-1) */
  readonly posTambor = computed(
    () => faixa(this.progresso(), FIM_JUNTA + 0.04, 0.97) * (ITENS.length - 1)
  );

  readonly ativo = computed(() => Math.round(this.posTambor()));

  @HostListener('window:scroll')
  @HostListener('window:resize')
  rolar(): void {
    const secao = this.host.nativeElement.querySelector('section') as HTMLElement;
    const caixa = secao.getBoundingClientRect();
    const percurso = secao.offsetHeight - window.innerHeight;
    this.alvo = Math.min(1, Math.max(0, -caixa.top / percurso));

    if (!this.rodando) {
      this.rodando = true;
      const quadro = () => {
        const atual = this.progresso();
        const diff = this.alvo - atual;
        if (Math.abs(diff) < 0.0004) {
          this.progresso.set(this.alvo);
          this.rodando = false;
          return;
        }
        this.progresso.set(atual + diff * 0.12);   /* movimento macio, com inércia */
        requestAnimationFrame(quadro);
      };
      requestAnimationFrame(quadro);
    }

    const item = this.host.nativeElement.querySelector('.vitrine__item') as HTMLElement | null;
    if (item) {
      this.largura.set(item.offsetWidth);
    }
  }

  /* ---------- TRANSFORMAÇÕES ---------- */

  transformar(i: number): string {
    const [x, y, rz, rx, esc] = this.pose(i);
    return `translate(${x}px, ${y}px) rotateZ(${rz}deg) rotateX(${rx}deg) scale(${esc})`;
  }

  /** pose de cada tela: [x, y, giroZ, inclinaçãoX, escala] */
  private pose(i: number): number[] {

    const n = ITENS.length;
    const W = this.largura();
    const H = W * 0.625;
    const p = this.progresso();

    /* 1. HEXÁGONO (cada tela é um lado, o anel gira) */
    const giro = faixa(p, 0, FIM_ANEL) * 60 - 20;
    let a = i * (360 / n) + giro;
    a = ((a + 180) % 360 + 360) % 360 - 180;           /* -180..180: evita girar à toa */
    const r = W / (2 * Math.tan(Math.PI / n)) + H / 2 + 4;
    const rad = a * Math.PI / 180;
    const hex = [Math.sin(rad) * r, -Math.cos(rad) * r, a, 0, 1];

    /* 2. SEQUÊNCIA VERTICAL */
    const seq = this.poseSequencia(i, i - this.posTambor(), W, H);

    if (p <= FIM_ANEL) {
      return hex;
    }
    if (p >= FIM_JUNTA) {
      return seq;
    }

    /* transição: cada tela vai direto do seu lado do hexágono
       para o seu lugar na sequência (sem pulo) */
    const t = suave(faixa(p, FIM_ANEL, FIM_JUNTA));
    return hex.map((v, k) => lerp(v, seq[k], t));
  }

  private poseSequencia(i: number, d: number, W: number, H: number): number[] {

    /* distância vertical: a próxima tela fica encostada na borda de baixo
       da tela e a anterior sai pela de cima, como no vídeo */
    const vh = window.innerHeight;
    const abaixo = vh * 0.42;
    const acima = vh * 0.36;
    const lado = i % 2 === 0 ? -1 : 1;
    const xc = lado * W * 0.06;

    if (d >= 0) {
      const t = Math.min(d, 2);
      const u = Math.min(1, t);
      return [
        lerp(xc, 0, u),
        t * abaixo,
        lado * 1.2 * (1 - u),
        lerp(18, 4, suave(u)),
        lerp(1.25, 1.18, u)
      ];
    }

    const t = Math.min(1, -d);
    return [
      lerp(xc, 0, t),
      -t * acima,
      lado * 1.2 * (1 - t),
      lerp(18, 84, suave(t)),
      lerp(1.25, 1.1, t)
    ];
  }

  opacidade(i: number): number {
    const p = this.progresso();
    if (p <= FIM_ANEL) {
      return 1;
    }
    const alvo = this.opacidadeSeq(i - this.posTambor());
    return p >= FIM_JUNTA ? alvo : lerp(1, alvo, suave(faixa(p, FIM_ANEL, FIM_JUNTA)));
  }

  private opacidadeSeq(d: number): number {
    if (d > 1) {
      return Math.max(0, 1 - (d - 1) * 1.5);   /* a que vem depois aparece aos poucos */
    }
    if (d < -0.85) {
      return Math.max(0, 1 - (-d - 0.85) * 6);  /* a que saiu some de lado */
    }
    return 1;
  }

  camada(i: number): number {
    if (this.progresso() < FIM_JUNTA) {
      return 10 + i;
    }
    return 100 - Math.round(Math.abs(i - this.posTambor()) * 10);
  }
}
