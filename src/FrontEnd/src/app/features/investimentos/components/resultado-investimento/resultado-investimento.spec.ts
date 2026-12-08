import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ResultadoInvestimento } from './resultado-investimento';
import { CalcularInvestimentoResponse } from '../../models/investimentos.model';

describe('ResultadoInvestimento', () => {
  let component: ResultadoInvestimento;
  let fixture: ComponentFixture<ResultadoInvestimento>;

  const resultado: CalcularInvestimentoResponse = {
    valorInicial: 10000,
    quantidadeMeses: 12,
    totalBruto: 11000,
    imposto: 150,
    totalLiquido: 10850
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResultadoInvestimento]
    }).compileComponents();

    fixture = TestBed.createComponent(ResultadoInvestimento);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('resultado', resultado);
    fixture.detectChanges();
  });

  it('é criado com o resultado informado', () => {
    expect(component).toBeTruthy();
    expect(component.resultado).toEqual(resultado);
  });

  it('exibe os valores bruto, imposto e líquido', () => {
    const texto = (fixture.nativeElement as HTMLElement).textContent ?? '';

    expect(texto).toContain('Valor inicial');
    expect(texto).toContain('Valor bruto');
    expect(texto).toContain('Imposto de renda');
    expect(texto).toContain('Valor líquido');
    expect(texto).toContain('10,000.00');
    expect(texto).toContain('11,000.00');
    expect(texto).toContain('150.00');
    expect(texto).toContain('10,850.00');
  });
});
