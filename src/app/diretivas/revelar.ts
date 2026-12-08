import {
  Directive,
  ElementRef,
  OnDestroy,
  OnInit,
  inject,
  input
} from '@angular/core';

/** Faz o elemento surgir quando entra na tela. */
@Directive({
  selector: '[appRevelar]'
})
export class Revelar implements OnInit, OnDestroy {

  /* aceita appRevelar (sem valor) ou [appRevelar]="120" (atraso em ms) */
  readonly atraso = input<number | string>('', { alias: 'appRevelar' });

  private readonly el = inject(ElementRef<HTMLElement>);
  private observador?: IntersectionObserver;

  ngOnInit(): void {

    const elemento: HTMLElement = this.el.nativeElement;
    elemento.style.setProperty('--atraso', `${Number(this.atraso()) || 0}ms`);

    if (!('IntersectionObserver' in window)) {
      elemento.classList.add('revelado');
      return;
    }

    this.observador = new IntersectionObserver(entradas => {
      if (entradas.some(e => e.isIntersecting)) {
        elemento.classList.add('revelado');
        this.observador?.disconnect();
      }
    }, { threshold: 0.15 });

    this.observador.observe(elemento);
  }

  ngOnDestroy(): void {
    this.observador?.disconnect();
  }
}
