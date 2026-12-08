using System;
using System.Collections.Generic;
using System.Text;

namespace CalculadoraCDB.Domain.Entities;

public class Investimento
{
    private const decimal TAXA_CDI = 0.009m;
    private const decimal TAXA_BANCO = 1.08m;

    public decimal ValorInicial { get; private set; }
    public int QuantidadeMeses { get; private set; }
    public decimal TotalBruto { get; private set; }
    public decimal Imposto { get; private set; }
    public decimal TotalLiquido { get; private set; }



    public Investimento(
        decimal valorInicial,
        int quantidadeMeses)
    {
        ValorInicial = valorInicial;
        QuantidadeMeses = quantidadeMeses;

        if (ValorInicial <= 0)
            throw new ArgumentException(
                "O valor inicial deve ser positivo.");

        if (QuantidadeMeses <= 1)
            throw new ArgumentException(
                "O prazo deve ser maior que um mês.");

        decimal taxaMensal = TAXA_CDI * TAXA_BANCO;

        decimal valorBruto = ValorInicial;

        for (int mes = 0; mes < QuantidadeMeses; mes++)
        {
            valorBruto *= (1 + taxaMensal);
        }

        decimal rendimento = valorBruto - ValorInicial;

        decimal aliquota = RetornaAliquota(QuantidadeMeses);

        decimal valorImposto = rendimento * aliquota;

        decimal valorLiquido = valorBruto - valorImposto;

        TotalBruto = valorBruto;
        Imposto = valorImposto;
        TotalLiquido = valorLiquido;

    }

    private static decimal RetornaAliquota(int quantidadeMeses)
    {
        return quantidadeMeses switch
        {
            <= 6 => 0.225m,
            <= 12 => 0.20m,
            <= 24 => 0.175m,
            _ => 0.15m
        };
    }

}

