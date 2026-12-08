import { Component } from '@angular/core';
import { TECNOLOGIAS } from '../../dados/perfil';
import { Revelar } from '../../diretivas/revelar';

@Component({
  selector: 'app-stack',
  imports: [Revelar],
  templateUrl: './stack.html',
  styleUrl: './stack.css'
})
export class Stack {
  readonly linhas = TECNOLOGIAS;
}
