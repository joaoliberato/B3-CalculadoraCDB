
import { Component, EventEmitter, Output, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { CalcularInvestimentoRequest } from '../../models/investimentos.model';

@Component({
  selector: 'app-formulario-investimento',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './formulario-investimento.html',
  styleUrl: './formulario-investimento.scss'
})
export class FormularioInvestimento {

  private readonly construtorFormulario = inject(FormBuilder);

  @Output()
  calcular = new EventEmitter<CalcularInvestimentoRequest>();

  formulario = this.construtorFormulario.group({
    valorInicial: [null as number | null, [
      Validators.required,
      Validators.min(0.01)
    ]],
    quantidadeMeses: [null as number | null, [
      Validators.required,
      Validators.min(2),
      Validators.pattern(/^\d+$/)
    ]]
  });

  enviar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const dados = this.formulario.getRawValue();

    this.calcular.emit({
      valorInicial: dados.valorInicial!,
      quantidadeMeses: dados.quantidadeMeses!
    });
  }
}
