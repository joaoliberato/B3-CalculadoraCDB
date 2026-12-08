using CalculadoraCDB.Domain.Entities;
using CalculadoraCDB.Domain.Interfaces;

namespace CalculadoraCDB.Application.Services;

public class CalculadoraCdbService : ICalculadoraCdbService
{

    public Investimento Calcular(
        decimal investimentoInicial,
        int quantidadeMeses)
    {
        return new Investimento(investimentoInicial, quantidadeMeses);
    }

}
