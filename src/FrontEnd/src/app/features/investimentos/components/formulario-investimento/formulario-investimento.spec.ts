import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormularioInvestimento } from './formulario-investimento';
import { CalcularInvestimentoRequest } from '../../models/investimentos.model';

describe('FormularioInvestimento', () => {
  let component: FormularioInvestimento;
  let fixture: ComponentFixture<FormularioInvestimento>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormularioInvestimento]
    }).compileComponents();

    fixture = TestBed.createComponent(FormularioInvestimento);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('é criado', () => {
    expect(component).toBeTruthy();
  });

  it('inicia com campos obrigatórios e prazo mínimo de dois meses', () => {
    expect(component.formulario.invalid).toBe(true);

    component.formulario.controls.valorInicial.setValue(100);
    component.formulario.controls.quantidadeMeses.setValue(1);
    expect(component.formulario.controls.quantidadeMeses.hasError('min')).toBe(true);

    component.formulario.controls.quantidadeMeses.setValue(2);
    expect(component.formulario.valid).toBe(true);
  });

  it('não emite dados quando o formulário é inválido e mostra os erros', () => {
    const emitir = vi.spyOn(component.calcular, 'emit');

    component.enviar();
    fixture.detectChanges();

    expect(emitir).not.toHaveBeenCalled();
    expect(component.formulario.controls.valorInicial.touched).toBe(true);
    expect(component.formulario.controls.quantidadeMeses.touched).toBe(true);
    expect(fixture.nativeElement.querySelectorAll('.erro').length).toBe(2);
  });

  it('emite os valores válidos ao enviar', () => {
    const requisicaoEsperada: CalcularInvestimentoRequest = {
      valorInicial: 10000,
      quantidadeMeses: 12
    };
    let requisicaoRecebida: CalcularInvestimentoRequest | undefined;
    component.calcular.subscribe((valor) => {
      requisicaoRecebida = valor;
    });
    component.formulario.setValue(requisicaoEsperada);

    component.enviar();

    expect(requisicaoRecebida).toEqual(requisicaoEsperada);
  });
});
