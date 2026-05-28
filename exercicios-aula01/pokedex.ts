// 1. Criamos a interface para mapear apenas o que vamos usar da PokéAPI.
interface PokemonTypeSlot {
  type: {
    name: string;
  };
}

interface PokeApiResponse {
  name: string;
  height: number; 
  weight: number; 
  types: PokemonTypeSlot[];
}

// 2. Capturamos o argumento passado pelo usuário no terminal
const pokemonInput = process.argv[2];

// Validação: Se o usuário esquecer de digitar o nome do Pokémon
if (!pokemonInput) {
  console.log("Por favor, informe o nome ou o ID do Pokémon. Ex: ts-node pokedex.ts pikachu");
  process.exit(1); // Fecha o programa com código de erro
}

// 3. Função principal assíncrona para buscar e exibir os dados
const buscarPokemon = async (busca: string): Promise<void> => {
  const url = `https://pokeapi.co/api/v2/pokemon/${busca.toLowerCase().trim()}`;

  try {
    // Faz a requisição HTTP para a API
    const response = await fetch(url);

    // Se a API responder com erro 404 (Não encontrado)
    if (response.status === 404) {
      console.log("Pokémon não encontrado!");
      return;
    }

    // Se der qualquer outro erro HTTP (ex: 500)
    if (!response.ok) {
      console.log("Ocorreu um erro ao buscar os dados na API.");
      return;
    }

    // Converte a resposta bruta em JSON usando a nossa interface
    const dados = (await response.json()) as PokeApiResponse;

    // 4. Formatação dos dados recebidos
    
    // Capitaliza o nome (Primeira letra maiúscula)
    const nomeCapitalizado = dados.name.charAt(0).toUpperCase() + dados.name.slice(1);
    
    // Converte altura de decímetros para metros
    const alturaMetros = dados.height / 10;
    
    // Converte peso de hectogramas para quilos
    const pesoKg = dados.weight / 10;
    
    // Mapeia os tipos do Pokémon e junta com uma barra "/" se houver mais de um
    // Ex: "Electric" ou "Grass / Poison"
    const tipos = dados.types
      .map((slot) => slot.type.name.charAt(0).toUpperCase() + slot.type.name.slice(1))
      .join(" / ");

    // 5. Exibe o resultado final formatado conforme o enunciado
    console.log(`${nomeCapitalizado} – ${alturaMetros} m – ${pesoKg} kg – ${tipos}`);

  } catch (error) {
    // Se o código cair aqui, significa que a internet caiu ou a URL está errada
    console.log("Erro de rede. Tente novamente.");
  }
};

// Executa a função passando o argumento do terminal
buscarPokemon(pokemonInput);