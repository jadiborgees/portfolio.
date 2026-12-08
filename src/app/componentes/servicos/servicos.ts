import { Component, signal } from '@angular/core';
import { SERVICOS } from '../../dados/perfil';
import { Revelar } from '../../diretivas/revelar';

@Component({
  selector: 'app-servicos',
  imports: [Revelar],
  template: `
    <section id="servicos" class="servicos secao-clara">
      <div class="servicos__caixa">
        <h2 class="servicos__titulo" appRevelar>O que eu faço</h2>
        <p class="servicos__sub" appRevelar>
          Do back-end ao app no celular: escolha um serviço para ver os detalhes.
        </p>

        <ul class="servicos__lista">
          @for (s of servicos; track s.nome; let i = $index) {
            <li [appRevelar]="i * 80">
              <button
                type="button"
                [attr.aria-expanded]="aberto() === i"
                (click)="aberto.set(aberto() === i ? -1 : i)"
              >
                <span>{{ s.nome }}</span>
                <i aria-hidden="true">{{ aberto() === i ? '−' : '+' }}</i>
              </button>
              @if (aberto() === i) {
                <p class="servicos__detalhe">{{ s.texto }}</p>
              }
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    .servicos {
      padding: 140px 24px;
    }
    .servicos__caixa {
      width: min(760px, 100%);
      margin: 0 auto;
      text-align: center;
    }
    .servicos__titulo {
      font-family: var(--fonte-display);
      font-size: clamp(2.4rem, 6vw, 4.6rem);
      font-weight: 800;
      line-height: 1;
      letter-spacing: -0.04em;
      text-transform: uppercase;
    }
    .servicos__sub {
      margin: 14px auto 48px;
      max-width: 460px;
      color: #6b6b6b;
      font-size: 0.9rem;
    }
    .servicos__lista {
      list-style: none;
      text-align: left;
    }
    .servicos__lista li {
      border-top: 1px solid rgba(0,0,0,0.12);
    }
    .servicos__lista li:last-child {
      border-bottom: 1px solid rgba(0,0,0,0.12);
    }
    .servicos__lista button {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 22px 4px;
      font-family: var(--fonte-display);
      font-size: clamp(1.1rem, 2vw, 1.5rem);
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.02em;
      transition: padding 0.4s var(--ease);
    }
    .servicos__lista button:hover {
      padding-left: 14px;
    }
    .servicos__lista i {
      font-style: normal;
      font-size: 1.5rem;
    }
    .servicos__detalhe {
      margin: 0 0 22px;
      padding: 22px 24px;
      border-radius: 8px;
      background: #111;
      color: #ededed;
      animation: abrir 0.5s var(--ease);
    }
    @keyframes abrir {
      from { opacity: 0; transform: translateY(-8px); }
    }
  `
})
export class Servicos {
  readonly servicos = SERVICOS;
  readonly aberto = signal(0);
}
