import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
  CalcularInvestimentoRequest,
  CalcularInvestimentoResponse
} from '../../features/investimentos/models/investimentos.model';

import { environment } from '../../../enviroments/enviroment';

@Injectable({
  providedIn: 'root'
})
export class InvestimentosService {

  private readonly http = inject(HttpClient);

  private readonly url =
    `${environment.apiUrl}/Investimentos`;

  calcular(
    requisicao: CalcularInvestimentoRequest
  ): Observable<CalcularInvestimentoResponse> {

    return this.http.post<CalcularInvestimentoResponse>(
      `${this.url}/calcular`,
      requisicao
    );
  }
}