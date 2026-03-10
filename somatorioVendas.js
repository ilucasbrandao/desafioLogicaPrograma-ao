const transacoes = [
  { valor: 150.5, tipo: "entrada" },
  { valor: 50.0, tipo: "saida" },
  { valor: 200.0, tipo: "entrada" },
  { valor: 30.25, tipo: "saida" },
];

let saldo = 0;

for (let i = 0; i < transacoes.length; i++) {
  if (transacoes[i].tipo === "entrada") {
    saldo += transacoes[i].valor;
  } else {
    saldo -= transacoes[i].valor;
  }
}

console.log(saldo.toFixed(2));
