namespace CalculadoraCDB.Api.Response
{
    public class InvestimentoResponse
    {
        public decimal ValorInicial { get; internal set; }
        public int QuantidadeMeses { get; internal set; }
        public decimal TotalBruto { get; internal set; }
        public decimal Imposto { get; internal set; }
        public decimal TotalLiquido { get; internal set; }
    }
}
