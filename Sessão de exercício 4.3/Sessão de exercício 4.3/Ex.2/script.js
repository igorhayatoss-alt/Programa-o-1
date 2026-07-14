let valorProduto = parseFloat(prompt("Insira o valor do produto:"));
let valorPago = parseFloat(prompt("Insira o valor pago:"));
let troco = valorPago - valorProduto;
alert(`O troco que você deve receber é R$ ${troco}.`);
console.log(`O troco que você deve receber é R$ ${troco}.`);