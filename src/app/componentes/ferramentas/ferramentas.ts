import { Component, ElementRef, signal, viewChild } from '@angular/core';

interface Ferramenta {
  nome: string;
  /** nome do ícone no Simple Icons */
  icone: string;
  area: string;
}

/**
 * Faixa "Feito com as ferramentas de sempre": logos brancos das linguagens
 * e frameworks, com setas para passar e "Ver todas" para abrir a lista.
 */
@Component({
  selector: 'app-ferramentas',
  template: `
    <section class="ferramentas" aria-labelledby="ferramentas-titulo">

      <div class="ferramentas__barra">
        <p id="ferramentas-titulo" class="ferramentas__titulo">
          <small>Feito com</small>
          As ferramentas de sempre.
        </p>

        <div class="ferramentas__acoes">
          <button type="button" class="ferramentas__todas" (click)="aberto.set(!aberto())" [attr.aria-expanded]="aberto()">
            {{ aberto() ? 'Fechar' : 'Ver todas (' + lista.length + ')' }}
          </button>
          <button type="button" class="seta" aria-label="Anterior" (click)="passar(-1)">‹</button>
          <button type="button" class="seta" aria-label="Próximo" (click)="passar(1)">›</button>
        </div>
      </div>

      <!-- faixa de logos -->
      <ul class="ferramentas__faixa" #faixa [class.ferramentas__faixa--grade]="aberto()">
        @for (f of lista; track f.icone) {
          <li class="ferramenta" [attr.title]="f.nome">
            <span class="ferramenta__logo" [style.--icone]="'url(' + url(f.icone) + ')'" aria-hidden="true"></span>
            <span class="ferramenta__nome">{{ f.nome }}</span>
            @if (aberto()) {
              <small>{{ f.area }}</small>
            }
          </li>
        }
      </ul>

    </section>
  `,
  styles: `
    .ferramentas {
      padding: 40px clamp(20px, 4.5vw, 80px) 56px;

      background: #070707;
      color: #ededed;

      border-top: 1px solid rgba(255, 255, 255, 0.08);
    }

    .ferramentas__barra {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 20px;

      margin-bottom: 28px;
    }

    .ferramentas__titulo {
      display: flex;
      flex-direction: column;

      font-family: var(--fonte-display);
      font-size: 0.78rem;
      font-weight: 800;
      text-transform: uppercase;
    }

    .ferramentas__titulo small {
      color: #8a8a8a;

      font-family: var(--fonte-mono);
      font-size: 0.62rem;
      font-weight: 400;
    }

    .ferramentas__acoes {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .ferramentas__todas {
      margin-right: 8px;

      color: #bdbdbd;

      font-family: var(--fonte-mono);
      font-size: 0.64rem;
      text-transform: uppercase;
    }

    .ferramentas__todas:hover {
      color: #fff;
    }

    .seta {
      width: 28px;
      height: 28px;

      border: 1px solid rgba(255, 255, 255, 0.25);
      border-radius: 50%;

      color: #ededed;
      font-size: 1rem;
      line-height: 1;

      transition: background 0.3s, color 0.3s;
    }

    .seta:hover {
      background: #ededed;
      color: #070707;
    }

    /* FAIXA */

    .ferramentas__faixa {
      list-style: none;

      display: flex;
      gap: clamp(28px, 5vw, 72px);

      overflow-x: auto;
      scroll-snap-type: x mandatory;
      scroll-behavior: smooth;
      scrollbar-width: none;

      padding: 6px 2px 10px;

      -webkit-mask-image: linear-gradient(90deg, #000 85%, transparent);
      mask-image: linear-gradient(90deg, #000 85%, transparent);
    }

    .ferramentas__faixa::-webkit-scrollbar {
      display: none;
    }

    .ferramenta {
      flex: 0 0 auto;

      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;

      scroll-snap-align: start;
    }

    .ferramenta__logo {
      width: clamp(30px, 2.8vw, 42px);
      aspect-ratio: 1;

      background: #ededed;

      /* logo branco: o ícone vira máscara */
      -webkit-mask: var(--icone) center / contain no-repeat;
      mask: var(--icone) center / contain no-repeat;

      opacity: 0.85;

      transition: opacity 0.3s, transform 0.4s var(--ease);
    }

    .ferramenta__nome {
      color: #8a8a8a;

      font-family: var(--fonte-mono);
      font-size: 0.58rem;
      text-transform: uppercase;
      white-space: nowrap;

      opacity: 0;
      transform: translateY(-4px);

      transition: opacity 0.3s, transform 0.3s;
    }

    .ferramenta:hover .ferramenta__logo {
      opacity: 1;
      transform: translateY(-4px) scale(1.08);
    }

    .ferramenta:hover .ferramenta__nome {
      opacity: 1;
      transform: none;
    }

    /* VER TODAS: vira grade com nome e área */

    .ferramentas__faixa--grade {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
      gap: 28px 20px;

      overflow: visible;

      -webkit-mask-image: none;
      mask-image: none;
    }

    .ferramentas__faixa--grade .ferramenta__nome {
      color: #ededed;
      opacity: 1;
      transform: none;
    }

    .ferramentas__faixa--grade small {
      margin-top: -6px;

      color: #6f6f6f;

      font-family: var(--fonte-mono);
      font-size: 0.55rem;
      text-transform: uppercase;
    }

    @media (max-width: 760px) {
      .ferramentas__barra {
        flex-direction: column;
        align-items: flex-start;
      }
      .ferramenta__nome {
        opacity: 1;
        transform: none;
      }
    }
  `
})
export class Ferramentas {

  readonly aberto = signal(false);
  private readonly faixa = viewChild.required<ElementRef<HTMLElement>>('faixa');

  readonly lista: Ferramenta[] = [
    { nome: 'Java', icone: 'openjdk', area: 'Back-end' },
    { nome: 'Spring Boot', icone: 'springboot', area: 'Back-end' },
    { nome: 'Spring Security', icone: 'springsecurity', area: 'Back-end' },
    { nome: 'JWT', icone: 'jsonwebtokens', area: 'Back-end' },
    { nome: 'JPA / Hibernate', icone: 'hibernate', area: 'Back-end' },
    { nome: 'Swagger', icone: 'swagger', area: 'Back-end' },
    { nome: 'MySQL', icone: 'mysql', area: 'Banco de dados' },
    { nome: 'Angular', icone: 'angular', area: 'Web' },
    { nome: 'TypeScript', icone: 'typescript', area: 'Web' },
    { nome: 'JavaScript', icone: 'javascript', area: 'Web' },
    { nome: 'HTML', icone: 'html5', area: 'Web' },
    { nome: 'CSS', icone: 'css', area: 'Web' },
    { nome: 'React Native', icone: 'react', area: 'Mobile' },
    { nome: 'Expo', icone: 'expo', area: 'Mobile' },
    { nome: 'Docker', icone: 'docker', area: 'Ferramentas' },
    { nome: 'Git', icone: 'git', area: 'Ferramentas' },
    { nome: 'Figma', icone: 'figma', area: 'Design' }
  ];

  url(icone: string): string {
    return `https://cdn.jsdelivr.net/npm/simple-icons@13/icons/${icone}.svg`;
  }

  passar(direcao: number): void {
    const el = this.faixa().nativeElement;
    el.scrollBy({ left: direcao * el.clientWidth * 0.6, behavior: 'smooth' });
  }
}
