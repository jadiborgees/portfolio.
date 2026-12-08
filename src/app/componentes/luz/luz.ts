import { Component } from '@angular/core';
import { Revelar } from '../../diretivas/revelar';

/** Cena escura com um feixe de luz e uma figura flutuando. */
@Component({
  selector: 'app-luz',
  imports: [Revelar],
  template: `
    <section class="luz" aria-label="Interlúdio">
      <div class="luz__feixe" aria-hidden="true"></div>
      <div class="luz__poeira" aria-hidden="true"></div>

      <svg class="luz__figura" viewBox="0 0 120 120" aria-hidden="true">
        <path d="M62 14a9 9 0 1 1-1 18 9 9 0 0 1 1-18zM52 36c8-3 18-2 24 4l10 14c2 3 1 6-2 7s-5 0-7-3l-6-8-4 16 14 14c2 2 2 5 0 7s-5 2-7 0L58 72l-10 20c-2 3-5 4-8 3s-4-5-2-8l12-26 2-16-8 6-12 2c-3 0-5-2-5-5s2-5 5-5l9-1z"/>
      </svg>

      <p class="luz__frase" appRevelar>
        Código é a parte que ninguém vê.<br>
        <span>Experiência é a parte que todo mundo sente.</span>
      </p>
    </section>
  `,
  styles: `
    .luz {
      position: relative;
      height: 100vh;
      overflow: hidden;
      background: #050505;
      display: grid;
      place-items: center;
    }
    .luz__feixe {
      position: absolute;
      top: -20%;
      left: 50%;
      width: 60vmax;
      height: 140%;
      transform: translateX(-30%) rotate(28deg);
      transform-origin: top center;
      background: linear-gradient(180deg, rgba(255,255,255,0.55), rgba(255,255,255,0.08) 60%, transparent);
      clip-path: polygon(46% 0, 54% 0, 100% 100%, 0 100%);
      filter: blur(18px);
      animation: oscilar 9s ease-in-out infinite alternate;
    }
    .luz__poeira {
      position: absolute;
      inset: 0;
      background-image:
        radial-gradient(1px 1px at 20% 30%, #fff 50%, transparent),
        radial-gradient(1px 1px at 60% 50%, #fff 50%, transparent),
        radial-gradient(1px 1px at 40% 70%, #fff 50%, transparent),
        radial-gradient(1.5px 1.5px at 55% 20%, #fff 50%, transparent),
        radial-gradient(1px 1px at 70% 80%, #fff 50%, transparent);
      opacity: 0.5;
      animation: poeira 14s linear infinite;
    }
    .luz__figura {
      position: relative;
      width: clamp(70px, 9vw, 120px);
      fill: #f5f5f5;
      filter: drop-shadow(0 0 24px rgba(255,255,255,0.7));
      animation: flutuar 6s ease-in-out infinite;
    }
    .luz__frase {
      position: absolute;
      bottom: 12vh;
      width: min(680px, 100% - 48px);
      text-align: center;
      font-family: var(--fonte-display);
      font-size: clamp(1.2rem, 2.4vw, 1.9rem);
      font-weight: 500;
      line-height: 1.3;
    }
    .luz__frase span {
      color: var(--cinza);
    }
    @keyframes oscilar {
      to { transform: translateX(-36%) rotate(24deg); }
    }
    @keyframes flutuar {
      50% { transform: translateY(-18px) rotate(-6deg); }
    }
    @keyframes poeira {
      to { transform: translateY(-60px); }
    }
  `
})
export class Luz {}
