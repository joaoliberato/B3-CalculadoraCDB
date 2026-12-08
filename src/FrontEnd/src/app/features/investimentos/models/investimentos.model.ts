export interface CalcularInvestimentoRequest {
  valorInicial: number;
  quantidadeMeses: number;
}

export interface CalcularInvestimentoResponse {
  valorInicial: number;
  quantidadeMeses: number;
  totalBruto: number;
  imposto: number;
  totalLiquido: number;
}