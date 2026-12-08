using CalculadoraCDB.Application.Services;
using CalculadoraCDB.Domain.Interfaces;
using FluentAssertions;

namespace CalculadoraCDB.Tests
{
    public class CalculadoraCDBTest
    {

        private readonly ICalculadoraCdbService _calculadora;

        public CalculadoraCDBTest()
        {

            _calculadora = new CalculadoraCdbService();
        }

        [Theory]
        [InlineData(10000, 2, 10195.34, 43.95, 10151.39)]
        [InlineData(10000, 6, 10597.55, 134.45, 10463.10)]
        [InlineData(10000, 12, 11230.82, 246.16, 10984.65)]
        [InlineData(10000, 24, 12613.13, 457.29, 12155.83)]
        [InlineData(10000, 25, 12735.73, 410.36, 12325.37)]
        public void Calcular_DeveRetornarInvestimentoCorreto(decimal valorInicial, int prazoMeses, decimal totalBrutoEsperado, decimal impostoEsperado, decimal totalLiquidoEsperado)
        {
            // Act
            var resultado = _calculadora.Calcular(
                valorInicial,
                prazoMeses);

            // Assert
            resultado.ValorInicial.Should().BeApproximately(valorInicial, 0.01m);
            resultado.QuantidadeMeses.Should().Be(prazoMeses);

            resultado.TotalBruto.Should().BeApproximately(totalBrutoEsperado, 0.01m);
            resultado.Imposto.Should().BeApproximately(impostoEsperado, 0.01m);
            resultado.TotalLiquido.Should().BeApproximately(totalLiquidoEsperado, 0.01m);
        }

        [Fact]
        public void Calcular_DeveRejeitarValorInicialIgualAZero()
        {
            // Arrange
            decimal valorInicial = 0m;
            int prazoMeses = 12;

            // Act
            Action acao = () =>
                _calculadora.Calcular(valorInicial, prazoMeses);

            // Assert
            acao.Should()
                .Throw<ArgumentException>()
                .WithMessage("O valor inicial deve ser positivo.");
        }

        [Fact]
        public void Calcular_DeveRejeitarValorInicialNegativo()
        {
            // Arrange
            decimal valorInicial = -1000m;
            int prazoMeses = 12;

            // Act
            Action acao = () =>
                _calculadora.Calcular(valorInicial, prazoMeses);

            // Assert
            acao.Should()
                .Throw<ArgumentException>()
                .WithMessage("O valor inicial deve ser positivo.");
        }

        [Theory]
        [InlineData(0)]
        [InlineData(1)]
        public void Calcular_DeveRejeitarPrazoMenorOuIgualAUmMes(
            int prazoMeses)
        {
            // Arrange
            decimal valorInicial = 10000m;

            // Act
            Action acao = () =>
                _calculadora.Calcular(valorInicial, prazoMeses);

            // Assert
            acao.Should()
                .Throw<ArgumentException>()
                .WithMessage("O prazo deve ser maior que um mês.");
        }

        [Fact]
        public void Calcular_DeveRetornarTotalLiquidoMenorQueTotalBruto()
        {
            // Arrange
            decimal valorInicial = 10000m;
            int prazoMeses = 12;

            // Act
            var resultado = _calculadora.Calcular(
                valorInicial,
                prazoMeses);

            // Assert
            resultado.TotalLiquido.Should()
                .BeLessThan(resultado.TotalBruto);

            resultado.Imposto.Should().BePositive();
        }

        [Fact]
        public void Calcular_DeveRetornarTotalBrutoMaiorQueValorInicial()
        {
            // Arrange
            decimal valorInicial = 10000m;
            int prazoMeses = 12;

            // Act
            var resultado = _calculadora.Calcular(
                valorInicial,
                prazoMeses);

            // Assert
            resultado.TotalBruto.Should()
                .BeGreaterThan(valorInicial);
        }

        [Fact]
        public void Calcular_DeveManterConsistenciaEntreValores()
        {
            // Arrange
            decimal valorInicial = 10000m;
            int prazoMeses = 12;

            // Act
            var resultado = _calculadora.Calcular(
                valorInicial,
                prazoMeses);

            // Assert
            resultado.TotalLiquido.Should().Be(
                resultado.TotalBruto - resultado.Imposto);
        }
    }


}
