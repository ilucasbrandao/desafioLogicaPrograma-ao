const funcionarios = [
  { nome: "Ana", depto: "Vendas" },
  { nome: "Bruno", depto: "TI" },
  { nome: "Carla", depto: "TI" },
  { nome: "Diego", depto: "Vendas" },
  { nome: "Eduarda", depto: "RH" },
];

let grupo = {};

for (let i = 0; i < funcionarios.length; i++) {
  let deptoAtual = funcionarios[i].depto;

  if (grupo[deptoAtual]) {
    grupo[deptoAtual].push(funcionarios[i].nome);
  } else {
    grupo[deptoAtual] = [funcionarios[i].nome];
  }
}

console.log(grupo);
