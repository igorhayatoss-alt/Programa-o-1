let dinheiro = +prompt("Insira a quantidade de dinheiro:");
let produtos = ~~prompt("Insira a quantidade de produtos:");
let preco = +prompt("Insira o preço de cada produto:");
let valorEntr = produtos*preco;

if(valorEntr > (dinheiro*0.8)){
    let parcela = (valorEntr*1.1)/3;
    let valorTot = valorEntr*1.1;
    alert(`Você deverá pagar 3x parcelas de R$${parcela.toFixed(2)} 
    \n sou R$${valorTot.toFixed(2)} total.`);
}
else{
    let desconto = valorEntr*0.95;
    alert(`Você deverá pagar à vista R$${desconto.toFixed(2)}.`);
}