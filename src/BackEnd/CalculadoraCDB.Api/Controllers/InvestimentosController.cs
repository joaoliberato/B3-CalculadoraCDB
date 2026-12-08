using CalculadoraCDB.Api.Requests;
using CalculadoraCDB.Api.Response;
using CalculadoraCDB.Domain.Interfaces;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;

namespace CalculadoraCDB.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class InvestimentosController : ControllerBase
    {
        private readonly ICalculadoraCdbService _calculadoraCdbService;

        public InvestimentosController(ICalculadoraCdbService calculadoraCdbService)
        {
            _calculadoraCdbService = calculadoraCdbService;
        }

        [HttpPost("calcular")]
        public IActionResult CalcularInvestimento([FromBody] InvestimentoRequest request)
        {
            try
            {
                var resultado = _calculadoraCdbService.Calcular(request.ValorInicial, request.QuantidadeMeses);
                if(resultado == null)
                {
                    return BadRequest(new { message = "Não foi possível calcular o investimento." });
                }

                return Ok(new InvestimentoResponse 
                {
                    ValorInicial = resultado.ValorInicial,
                    QuantidadeMeses = resultado.QuantidadeMeses,
                    TotalBruto = resultado.TotalBruto,
                    Imposto = resultado.Imposto,
                    TotalLiquido = resultado.TotalLiquido
                });
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

    }
}
