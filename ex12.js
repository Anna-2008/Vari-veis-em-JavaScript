// Variável no escopo global
let idade = 25;

// Novo escopo de bloco
if (true) {
  let idade = 30; // Shadowing
  console.log("Dentro do bloco:", idade);
}

// Exibe a variável externa
console.log("Fora do bloco:", idade);
