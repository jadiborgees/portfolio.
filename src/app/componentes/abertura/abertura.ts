import { Component, OnInit, output, signal } from '@angular/core';

/** Tela de abertura: nome dentro de um anel ondulado que se desenha. */
@Component({
  selector: 'app-abertura',
  templateUrl: './abertura.html',
  styleUrl: './abertura.css'
})
export class Abertura implements OnInit {

  readonly terminou = output<void>();
  readonly saindo = signal(false);
  readonly progresso = signal(0);

  /* anel "ondulado": círculo com pequenas ondas */
  readonly caminho = this.gerarAnel();

  ngOnInit(): void {

    document.body.classList.add('carregando');

    const inicio = performance.now();
    const duracao = 1700;

    const passo = (agora: number) => {
      const p = Math.min(1, (agora - inicio) / duracao);
      this.progresso.set(Math.round(p * 100));

      if (p < 1) {
        requestAnimationFrame(passo);
      } else {
        this.saindo.set(true);
        setTimeout(() => {
          document.body.classList.remove('carregando');
          this.terminou.emit();
        }, 900);
      }
    };

    requestAnimationFrame(passo);
  }

  private gerarAnel(): string {
    const pontos: string[] = [];
    const cx = 150, cy = 150;

    for (let i = 0; i <= 360; i += 3) {
      const a = (i * Math.PI) / 180;
      const r = 110 + Math.sin(a * 7) * 6 + Math.sin(a * 3 + 1) * 4;
      pontos.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
    }

    return 'M' + pontos.join(' L') + ' Z';
  }
}
