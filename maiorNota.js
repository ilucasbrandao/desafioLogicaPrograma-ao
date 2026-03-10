const alunos = [
  { nome: "Ana", nota: 7.5 },
  { nome: "Bruno", nota: 9.2 },
  { nome: "Carla", nota: 8.8 },
  { nome: "Diego", nota: 9.5 },
  { nome: "Eduarda", nota: 6.0 },
];

let melhorNota = alunos[0];

for (let i = 1; i < alunos.length; i++) {
  if (alunos[i].nota > melhorNota.nota) {
    melhorNota = alunos[i];
  }
}

console.log(melhorNota);
