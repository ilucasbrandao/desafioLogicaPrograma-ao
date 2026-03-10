const word = "LU";
let palindromo = "";

if (!word || word.length < 1) throw Error("Não há nenhuma palavra digitada.");

for (let i = word.length - 1; i >= 0; i--) {
  palindromo = palindromo + word[i];
}

if (palindromo.toUpperCase() === word.toUpperCase()) {
  console.log(`A palavra: ${word} é um Palíndromo.`);
} else {
  console.log(
    `A palavra '${word}' não é um Palíndromo. Seu resultado inverso é ${palindromo.toUpperCase()}`,
  );
}
