
import { Component, Input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';

import { CalcularInvestimentoResponse } from '../../models/investimentos.model';

@Component({
  selector: 'app-resultado-investimento',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './resultado-investimento.html',
  styleUrl: './resultado-investimento.scss'
})
export class ResultadoInvestimento {

  @Input({ required: true })
  resultado!: CalcularInvestimentoResponse;
}
