using CalculadoraCDB.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace CalculadoraCDB.Domain.Interfaces;

public interface ICalculadoraCdbService
{
    Investimento Calcular(decimal investimentoInicial, int quantidadeMeses);
}
