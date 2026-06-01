interface Usuario {
  id: number;
  nome: string;
  email: string;
  senha: string;
}

type UsuarioSemSenha = Omit<Usuario, "senha">;

type UsuarioAtualizacao = Partial<Usuario>;

function exibirPerfil(u: UsuarioSemSenha): void {
  console.log("--- PERFIL DO USUÁRIO ---");
  console.log(`ID: ${u.id}`);
  console.log(`Nome: ${u.nome}`);
  console.log(`E-mail: ${u.email}`);
}

function atualizarUsuario(id: number, dados: UsuarioAtualizacao): void {
  console.log(`\n --- ATUALIZANDO USUÁRIO ID: ${id} ---`);
  
  if (dados.nome) {
    console.log(`-> Nome alterado para: ${dados.nome}`);
  }
  if (dados.email) {
    console.log(`-> E-mail alterado para: ${dados.email}`);
  }
  if (dados.senha) {
    console.log(`-> Senha alterada com sucesso no banco de dados!`);
  }
  
  console.log("Dados validados e salvos!");
}

const perfilDoGustavo: UsuarioSemSenha = {
  id: 1,
  nome: "Gustavo Furtado",
  email: "gustavo@email.com"
};

exibirPerfil(perfilDoGustavo);

const mudancaDados: UsuarioAtualizacao = {
  email: "gustavo.novo@email.com"
};

atualizarUsuario(1, mudancaDados);