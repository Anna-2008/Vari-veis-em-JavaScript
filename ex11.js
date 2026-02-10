// Variável global
var nome = "Ana";

// Função com variável de mesmo nome
function mostrarNome() {
  var nome = "Carlos"; // Shadowing
  console.log(nome);
}

// Executa a função
mostrarNome();

// Exibe a variável global
console.log(nome);
