# Simulador de CDB

Aplicação web para simular o rendimento de um Certificado de Depósito Bancário (CDB). O usuário informa o valor inicial e o prazo em meses; a API calcula o valor bruto, o imposto de renda e o valor líquido estimado.

## Tecnologias

- **Frontend:** Angular CLI 22.3.0, TypeScript e Vitest.
- **Backend:** ASP.NET Core Web API, .NET 10 (`net10.0`).
- **Testes do backend:** xUnit, FluentAssertions e Coverlet.
- **Testes do frontend:** Angular Testing e Vitest.

## Estrutura da solução

Os projetos estão reunidos em `CalculadoraCDB.slnx` para compilar pela mesma solução no Visual Studio.

```text
src/
├── BackEnd/
│   ├── CalculadoraCDB.Api/          # Endpoints HTTP e configuração da API
│   ├── CalculadoraCDB.Application/  # Serviço de aplicação
│   ├── CalculadoraCDB.Domain/       # Entidade e regras do cálculo
│   └── CalculadoraCDB.Tests/        # Testes unitários da camada lógica
└── FrontEnd/                       # Aplicação Angular CLI
```

## Regras do cálculo

Para o exercício, as taxas são fixas: CDI mensal de **0,9%** e remuneração do banco de **108% do CDI**. O saldo é capitalizado mês a mês:

```text
taxa mensal = CDI × remuneração do banco
valor bruto = valor inicial × (1 + taxa mensal) ^ prazo em meses
```

O imposto incide sobre o rendimento (`valor bruto - valor inicial`), conforme o prazo:

| Prazo da aplicação | Alíquota de IR |
| ------------------ | -------------: |
| Até 6 meses        |          22,5% |
| De 7 a 12 meses    |            20% |
| De 13 a 24 meses   |          17,5% |
| Acima de 24 meses  |            15% |

O valor líquido é o valor bruto menos o imposto. A API valida valor inicial positivo e prazo maior que um mês.

## Pré-requisitos

- .NET SDK 10.0 ou superior.
- Node.js e npm compatíveis com Angular CLI 22.
- Visual Studio com suporte a projetos JavaScript (`.esproj`) ou um editor de código.

Confira as instalações:

```powershell
dotnet --version
node --version
npm.cmd --version
```

## Executar localmente

O frontend e a API devem permanecer ativos em terminais separados.

### 1. Preparar e iniciar a API

Na raiz do repositório:

```powershell
dotnet dev-certs https --trust
dotnet run --project .\src\BackEnd\CalculadoraCDB.Api\CalculadoraCDB.Api.csproj --launch-profile https
```

A API fica disponível em `https://localhost:7211`. A documentação Swagger fica em `https://localhost:7211/swagger` enquanto a API está no ambiente de desenvolvimento. Na primeira execução, confie no certificado HTTPS de desenvolvimento quando solicitado.

### 2. Preparar e iniciar o frontend

Em outro terminal:

```powershell
cd .\src\FrontEnd
npm.cmd install
npm.cmd start
```

Abra `http://localhost:4200`. O frontend está configurado para chamar `https://localhost:7211/api`. Se o navegador informar que o certificado da API não é confiável, execute `dotnet dev-certs https --trust` e reinicie o navegador.

No PowerShell do Windows, os exemplos usam `npm.cmd` para evitar bloqueios de política de execução do arquivo `npm.ps1`.

### Executar os dois projetos pelo Visual Studio

Abra `CalculadoraCDB.slnx`. Para iniciar API e frontend com **F5**, configure a solução para iniciar vários projetos:

1. Clique com o botão direito na solução e escolha **Configure Startup Projects**.
2. Selecione **Multiple startup projects**.
3. Configure `CalculadoraCDB.Api` como **Start**, usando o perfil `https`.
4. Configure `CalculadoraCDB.Angular` como **Start without debugging**.
5. Aplique as alterações e pressione **F5**.

O projeto Angular inicia o comando `npm.cmd run start -- --open`, que executa `ng serve` e abre o navegador.

## API

### Calcular investimento

```http
POST https://localhost:7211/api/Investimentos/calcular
Content-Type: application/json
```

Corpo da requisição:

```json
{
  "valorInicial": 10000,
  "quantidadeMeses": 12
}
```

A resposta contém `valorInicial`, `quantidadeMeses`, `totalBruto`, `imposto` e `totalLiquido`.

## Testes

### Backend e cobertura

Na raiz do repositório, execute:

```powershell
dotnet test .\src\BackEnd\CalculadoraCDB.Tests\CalculadoraCDB.Tests.csproj --collect:"XPlat Code Coverage"
```

O relatório Cobertura é gerado em `TestResults/<identificador>/coverage.cobertura.xml`. A última medição registrada para a camada lógica foi **95,55% de cobertura de linhas** (43 de 45) e **100% de cobertura de ramificações** (12 de 12), acima da meta de 90% definida na avaliação.

### Frontend

Na pasta `src/FrontEnd`:

```powershell
npm.cmd test -- --watch=false
```

Para gerar o build de produção:

```powershell
npm.cmd run build
```

Os testes unitários do Angular foram implementados como item adicional (stretch goal) da avaliação.
