interface Livro{
titulo: string
autor:string
ano: number
disponivel: boolean
}

const biblioteca: Livro[] = [
  {
    titulo: "O Senhor dos Anéis",
    autor: "J.R.R. Tolkien",
    ano: 1954,
    disponivel: true
  },
  {
    titulo: "1984",
    autor: "George Orwell",
    ano: 1949,
    disponivel: false // Este não deve aparecer na lista final
  },
  {
    titulo: "O Hobbit",
    autor: "J.R.R. Tolkien",
    ano: 1937,
    disponivel: true
  },
  {
    titulo: "Admirável Mundo Novo",
    autor: "Aldous Huxley",
    ano: 1932,
    disponivel: true
  }
];

function listarTitulosDisponiveis(livros: Livro[]): string[] {
  return livros
    // filtrando apenas os livros que estão disponíveis
    .filter((livro: Livro) => livro.disponivel === true)
    .map((livro: Livro) => livro.titulo);
}

const titulosDisponiveis = listarTitulosDisponiveis(biblioteca);

console.log("Livros disponíveis para empréstimo:");
console.log(titulosDisponiveis);