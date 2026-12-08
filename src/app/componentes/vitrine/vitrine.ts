import { Component, HostListener, signal } from '@angular/core';

interface ItemVitrine {
  imagem: string;
  nome: string;
  tipo: string;
}

/**
 * Anel de telas que gira com a rolagem, "PROJETOS '26" no centro.
 * Cada tela parece uma janelinha de navegador; colorida ao passar o mouse.
 */
@Component({
  selector: 'app-vitrine',
  template: `
    <section class="vitrine secao-clara" aria-label="Vitrine de projetos">

      <!-- círculo fino que liga as telas -->
      <span class="vitrine__orbita" aria-hidden="true"></span>

      <div class="vitrine__anel" [style.transform]="'rotate(' + giro() + 'deg)'">
        @for (item of itens; track item.imagem; let i = $index) {
          <a
            href="#projetos"
            class="vitrine__item"
            [style.--angulo]="i * (360 / itens.length) + 'deg'"
            [style.--contra]="-(i * (360 / itens.length)) - giro() + 'deg'"
            [attr.aria-label]="item.nome"
          >
            <span class="janela">
              <span class="janela__barra" aria-hidden="true"><i></i><i></i><i></i></span>
              <img [src]="item.imagem" [alt]="item.nome" loading="lazy">
            </span>
            <span class="vitrine__legenda">{{ item.nome }} <small>{{ item.tipo }}</small></span>
          </a>
        }
      </div>

      <div class="vitrine__centro">
        <small>Trabalhos selecionados</small>
        <strong>Projetos '{{ ano }}</strong>
        <span>Web · Mobile · Back-end</span>
      </div>

    </section>
  `,
  styles: `
    .vitrine {
      --raio: clamp(170px, 25vw, 340px);
      --largura: clamp(130px, 15vw, 220px);

      position: relative;
      height: 120vh;
      min-height: 760px;
      display: grid;
      place-items: center;
      overflow: hidden;
    }

    .vitrine__orbita {
      position: absolute;
      width: calc(var(--raio) * 2);
      aspect-ratio: 1;
      border: 1px dashed rgba(0, 0, 0, 0.18);
      border-radius: 50%;
    }

    .vitrine__anel {
      position: relative;
      width: 0;
      height: 0;
      transition: transform 0.15s linear;
    }

    .vitrine__item {
      position: absolute;
      left: 0;
      top: 0;
      width: var(--largura);
      transform:
        translate(-50%, -50%)
        rotate(var(--angulo))
        translateY(calc(var(--raio) * -1))
        rotate(var(--contra));
    }

    .janela {
      display: block;
      overflow: hidden;
      border-radius: 10px;
      background: #fff;
      box-shadow:
        0 0 0 1px rgba(0, 0, 0, 0.06),
        0 18px 40px rgba(0, 0, 0, 0.16);
      transition: transform 0.5s var(--ease), box-shadow 0.5s;
    }

    .janela__barra {
      display: flex;
      gap: 4px;
      padding: 6px 8px;
      background: #f3f2ef;
      border-bottom: 1px solid rgba(0, 0, 0, 0.06);
    }

    .janela__barra i {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #d3d1cb;
    }

    .janela img {
      display: block;
      width: 100%;
      aspect-ratio: 16 / 10;
      object-fit: cover;
      object-position: top;
      filter: grayscale(1) contrast(1.05);
      transition: filter 0.5s;
    }

    .vitrine__legenda {
      display: block;
      margin-top: 10px;
      font-family: var(--fonte-display);
      font-size: 0.8rem;
      font-weight: 700;
      text-transform: uppercase;
      text-align: center;
      opacity: 0;
      transform: translateY(-4px);
      transition: opacity 0.4s, transform 0.4s;
    }

    .vitrine__legenda small {
      display: block;
      color: #8a8a8a;
      font-family: var(--fonte-mono);
      font-size: 0.6rem;
      font-weight: 400;
    }

    .vitrine__item:hover .janela {
      transform: scale(1.12);
      box-shadow: 0 0 0 1px rgba(0,0,0,0.08), 0 28px 60px rgba(0, 0, 0, 0.25);
    }

    .vitrine__item:hover img {
      filter: none;
    }

    .vitrine__item:hover .vitrine__legenda {
      opacity: 1;
      transform: none;
    }

    .vitrine__centro {
      position: absolute;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      text-align: center;
      pointer-events: none;
    }

    .vitrine__centro small,
    .vitrine__centro span {
      color: #7a7a7a;
      font-family: var(--fonte-mono);
      font-size: 0.7rem;
      letter-spacing: 0.12em;
      text-transform: uppercase;
    }

    .vitrine__centro strong {
      font-family: var(--fonte-display);
      font-size: clamp(2rem, 4.4vw, 3.8rem);
      font-weight: 800;
      line-height: 1;
      letter-spacing: -0.04em;
      text-transform: uppercase;
    }

    @media (max-width: 760px) {
      .vitrine {
        --raio: 38vw;
        --largura: 30vw;
        height: 100vh;
        min-height: 620px;
      }
      .vitrine__centro strong {
        font-size: 1.6rem;
      }
    }
  `
})
export class Vitrine {

  readonly ano = String(new Date().getFullYear()).slice(2);
  readonly giro = signal(0);

  /* 6 telas diferentes, uma de cada projeto/variação */
  readonly itens: ItemVitrine[] = [
    { imagem: '/projetos/petvitaliz-web-claro-site.jpg', nome: 'PetVitaliz', tipo: 'Site · tema claro' },
    { imagem: '/projetos/cintra-beauty-site.jpg', nome: 'Elegance Cintra', tipo: 'E-commerce' },
    { imagem: '/projetos/app-1-inicio.jpg', nome: 'PetVitaliz App', tipo: 'Mobile' },
    { imagem: '/projetos/biblioteca-site.jpg', nome: 'Biblioteca', tipo: 'Painel admin' },
    { imagem: '/projetos/petvitaliz-web-site.jpg', nome: 'PetVitaliz', tipo: 'Site · tema escuro' },
    { imagem: '/projetos/cintra-2-asad-site.jpg', nome: 'Elegance Cintra', tipo: 'Banners editoriais' }
  ];

  @HostListener('window:scroll')
  rolar(): void {
    this.giro.set(window.scrollY * 0.05);
  }
}
