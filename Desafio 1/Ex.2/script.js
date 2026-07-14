let Valor = prompt("Qual o valor do produto?");
let Desconto = prompt("Qual foi a porcentagem do desconto?");
let valor = Valor*Desconto/100
let valorFinal = Valor - valor
alert(`O valor final do produto será ${valorFinal}`);
alert(`O valor descontado do produto é ${valor}`);
