import { TestBed } from '@angular/core/testing';
import {
  HttpTestingController,
  provideHttpClientTesting
} from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

import { InvestimentosService } from './investimentos';
import { environment } from '../../../enviroments/enviroment';
import {
  CalcularInvestimentoRequest,
  CalcularInvestimentoResponse
} from '../../features/investimentos/models/investimentos.model';

describe('InvestimentosService', () => {
  let service: InvestimentosService;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });

    service = TestBed.inject(InvestimentosService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTesting.verify());

  it('é criado', () => {
    expect(service).toBeTruthy();
  });

  it('envia os dados para o endpoint de cálculo e devolve a resposta', () => {
    const requisicao: CalcularInvestimentoRequest = {
      valorInicial: 10000,
      quantidadeMeses: 12
    };
    const resposta: CalcularInvestimentoResponse = {
      valorInicial: 10000,
      quantidadeMeses: 12,
      totalBruto: 11000,
      imposto: 150,
      totalLiquido: 10850
    };
    let respostaRecebida: CalcularInvestimentoResponse | undefined;

    service.calcular(requisicao).subscribe((valor) => {
      respostaRecebida = valor;
    });

    const chamada = httpTesting.expectOne(
      `${environment.apiUrl}/Investimentos/calcular`
    );
    expect(chamada.request.method).toBe('POST');
    expect(chamada.request.body).toEqual(requisicao);

    chamada.flush(resposta);

    expect(respostaRecebida).toEqual(resposta);
  });
});
