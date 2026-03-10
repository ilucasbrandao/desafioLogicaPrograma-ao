const produtos = [
  { nome: "Teclado Mecânico", preco: 150, emEstoque: true },
  { nome: "Mouse Comum", preco: 40, emEstoque: true },
  { nome: "Monitor 24'", preco: 900, emEstoque: false },
  { nome: "Headset Gamer", preco: 250, emEstoque: true },
  { nome: "Cabo HDMI", preco: 30, emEstoque: false },
];

let moreCent = [];

for (let i = 0; i < produtos.length; i++) {
  if (produtos[i].preco > 100 && produtos[i].emEstoque === true) {
    moreCent.push(produtos[i].nome);
  }
}

console.log(moreCent);
