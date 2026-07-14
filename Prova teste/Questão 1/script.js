let base = parseFloat(prompt("Insira o tamanho da base do terreno:"));
let altura = parseFloat(prompt("Insira a altura do seu terreno:"));
let preco = parseFloat(prompt("Insira o preço do metro quadrado do terreno:"));
let area = (base*altura)/2;
let precoTotal = area*preco;
alert(`A área do seu terreno é ${area .toFixed(2)}`);
alert(`O preço do terreno é R$ ${precoTotal .toFixed(2)}`);