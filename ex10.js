// Variável global
let mensagem = "Mensagem global";

// Função com variável local
function exibirMensagem() {
  let texto = "Mensagem local";
  console.log(mensagem);
  console.log(texto);
}

// Chama a função
exibirMensagem();

// A variável global pode ser acessada fora
console.log(mensagem);

// A variável local não pode
// console.log(texto); // erro

