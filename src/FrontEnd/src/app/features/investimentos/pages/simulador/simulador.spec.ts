import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Subject, throwError } from 'rxjs';
import { vi } from 'vitest';

import { InvestimentosService } from '../../../../core/services/investimentos';
import {
  CalcularInvestimentoRequest,
  CalcularInvestimentoResponse
} from '../../models/investimentos.model';
import { Simulador } from './simulador';

describe('Simulador', () => {
  let component: Simulador;
  let fixture: ComponentFixture<Simulador>;
  let investimentosMock: { calcular: ReturnType<typeof vi.fn> };

  const requisicao: CalcularInvestimentoRequest = {
    valorInicial: 10000,
    quantidadeMeses: 12
  };
  const resposta: CalcularInvestimentoResponse = {
    ...requisicao,
    totalBruto: 11000,
    imposto: 150,
    totalLiquido: 10850
  };

  beforeEach(async () => {
    investimentosMock = { calcular: vi.fn() };

    await TestBed.configureTestingModule({
      imports: [Simulador],
      providers: [
        { provide: InvestimentosService, useValue: investimentosMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Simulador);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('é criado', () => {
    expect(component).toBeTruthy();
  });

  it('mostra o estado vazio antes de calcular', () => {
    expect(fixture.nativeElement.textContent).toContain('Seu resultado aparece aqui');
    expect(component.resultado()).toBeUndefined();
  });

  it('mostra carregamento e depois exibe a resposta recebida', () => {
    const respostaPendente = new Subject<CalcularInvestimentoResponse>();
    investimentosMock.calcular.mockReturnValue(respostaPendente);

    component.calcular(requisicao);
    fixture.detectChanges();

    expect(investimentosMock.calcular).toHaveBeenCalledWith(requisicao);
    expect(component.carregando()).toBe(true);
    expect(fixture.nativeElement.textContent).toContain('Calculando seu investimento...');

    respostaPendente.next(resposta);
    respostaPendente.complete();
    fixture.detectChanges();

    expect(component.carregando()).toBe(false);
    expect(component.resultado()).toEqual(resposta);
    expect(fixture.nativeElement.textContent).toContain('Resumo do investimento');
    expect(fixture.nativeElement.textContent).toContain('10,850.00');
  });

  it('exibe uma mensagem amigável quando a API falha', () => {
    investimentosMock.calcular.mockReturnValue(
      throwError(() => new Error('API indisponível'))
    );

    component.calcular(requisicao);
    fixture.detectChanges();

    expect(component.carregando()).toBe(false);
    expect(component.mensagemErro()).toBe(
      'Não foi possível realizar a simulação. Tente novamente.'
    );
    expect(fixture.nativeElement.querySelector('[role="alert"]')?.textContent)
      .toContain('Não foi possível realizar a simulação');
  });
});
