import { Component, computed, signal } from '@angular/core';
import { TRAJETORIA } from '../../dados/perfil';
import { Revelar } from '../../diretivas/revelar';

@Component({
  selector: 'app-trajetoria',
  imports: [Revelar],
  templateUrl: './trajetoria.html',
  styleUrl: './trajetoria.css'
})
export class Trajetoria {

  readonly abas = TRAJETORIA;
  readonly ativa = signal(0);
  readonly atual = computed(() => this.abas[this.ativa()]);
}
