import { Component, HostListener, OnInit, signal } from '@angular/core';

/** Cursor personalizado (só em telas com mouse). */
@Component({
  selector: 'app-cursor',
  template: `
    @if (ativo()) {
      <span class="ponto" [style.transform]="'translate(' + x() + 'px,' + y() + 'px)'"></span>
      <span
        class="anel"
        [class.anel--sobre]="sobreLink()"
        [style.transform]="'translate(' + ax() + 'px,' + ay() + 'px)'"
      ></span>
    }
  `,
  styles: `
    span {
      position: fixed;
      left: 0;
      top: 0;
      z-index: 9400;
      pointer-events: none;
      border-radius: 50%;
    }
    .ponto {
      width: 6px;
      height: 6px;
      margin: -3px 0 0 -3px;
      background: #fff;
      mix-blend-mode: difference;
    }
    .anel {
      width: 38px;
      height: 38px;
      margin: -19px 0 0 -19px;
      border: 1px solid #fff;
      mix-blend-mode: difference;
      transition: width 0.3s var(--ease), height 0.3s var(--ease), margin 0.3s var(--ease), background 0.3s;
    }
    .anel--sobre {
      width: 70px;
      height: 70px;
      margin: -35px 0 0 -35px;
      background: rgba(255, 255, 255, 0.15);
      
    }
  `
})
export class Cursor implements OnInit {

  readonly ativo = signal(false);
  readonly x = signal(-100);
  readonly y = signal(-100);
  readonly ax = signal(-100);
  readonly ay = signal(-100);
  readonly sobreLink = signal(false);

  ngOnInit(): void {

    const temMouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!temMouse || semMovimento) {
      return;
    }

    this.ativo.set(true);
    document.documentElement.classList.add('cursor-proprio');

    /* o anel segue o ponto com atraso suave */
    const seguir = () => {
      this.ax.update(v => v + (this.x() - v) * 0.18);
      this.ay.update(v => v + (this.y() - v) * 0.18);
      requestAnimationFrame(seguir);
    };

    requestAnimationFrame(seguir);
  }

  @HostListener('document:mousemove', ['$event'])
  mover(e: MouseEvent): void {
    this.x.set(e.clientX);
    this.y.set(e.clientY);

    const alvo = e.target as HTMLElement | null;
    this.sobreLink.set(!!alvo?.closest('a, button, [data-cursor]'));
  }
}
