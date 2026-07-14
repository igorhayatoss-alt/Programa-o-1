let valorQuilo = parseFloat(prompt("Digite o valor por Kg do produto:"));
let comido = parseFloat(prompt("Digite quanto/s Kg você comeu:"));
let valorFinal = valorQuilo*comido;
alert(`O valor à pagar é de ${valorFinal}.`);
console.log(`O valor à pagar é de R$ ${valorFinal}.`);