const vendas = [101, 202, 101, 303, 202, 202, 404];
let objVendas = {};

for (let i = 0; i < vendas.length; i++) {
  let idAtual = vendas[i];

  if (objVendas[idAtual]) {
    objVendas[idAtual] += 1;
  } else {
    objVendas[idAtual] = 1;
  }
}

console.log(objVendas);
