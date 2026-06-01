type Sucesso = { tipo: "sucesso"; dados: string[] };
type Erro = { tipo: "erro"; mensagem: string };

type Resultado = Sucesso | Erro;

function exibirResultado(r: Resultado): void {
  if (r.tipo === "sucesso") {
    console.log("Operação realizada com sucesso!");
    console.log("Dados recebidos:", r.dados);
  } 
  else if (r.tipo === "erro") {
    console.log("Algo deu errado.");
    console.log("Mensagem de erro:", r.mensagem); 
  }
}

const respostaPositiva: Resultado = {
  tipo: "sucesso",
  dados: ["Pikachu", "Bulbasaur", "Charmander"]
};

// Teste 2: Simulando um caso de Erro
const respostaNegativa: Resultado = {
  tipo: "erro",
  mensagem: "Falha na conexão com o servidor da PokéAPI."
};

console.log("--- Executando Teste de Sucesso ---");
exibirResultado(respostaPositiva);

console.log("\n--- Executando Teste de Erro ---");
exibirResultado(respostaNegativa);