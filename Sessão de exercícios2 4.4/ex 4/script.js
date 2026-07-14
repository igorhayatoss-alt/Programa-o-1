let idade = ~~prompt("Insira a idade:");
let preco = +prompt("Insira o preço:");

if(idade <= 12){
    let sla = preco/2
    alert(`Seu filho paga meia entrada R$ ${sla .toFixed}.`);
}
else{
    alert("Paga inteira but")
}