
import { Component, inject, signal } from '@angular/core';

import { FormularioInvestimento }
  from '../../components/formulario-investimento/formulario-investimento';

import { ResultadoInvestimento }
  from '../../components/resultado-investimento/resultado-investimento';

import { InvestimentosService }
  from '../../../../core/services/investimentos';

import {
  CalcularInvestimentoRequest,
  CalcularInvestimentoResponse
} from '../../models/investimentos.model';

@Component({
  selector: 'app-simulador',
  standalone: true,
  imports: [
    FormularioInvestimento,
    ResultadoInvestimento
  ],
  templateUrl: './simulador.html',
  styleUrl: './simulador.scss'
})
export class Simulador {

  private readonly investimentosService = inject(InvestimentosService);

  resultado = signal<CalcularInvestimentoResponse | undefined>(undefined);
  carregando = signal(false);
  mensagemErro = signal('');

  calcular(requisicao: CalcularInvestimentoRequest): void {
    this.carregando.set(true);
    this.mensagemErro.set('');
    this.resultado.set(undefined);

    this.investimentosService.calcular(requisicao).subscribe({
      next: (resposta) => {
        this.resultado.set(resposta);
        this.carregando.set(false);
      },
      error: () => {
        this.mensagemErro.set('Não foi possível realizar a simulação. Tente novamente.');

        this.carregando.set(false);
      }
    });
  }
}
