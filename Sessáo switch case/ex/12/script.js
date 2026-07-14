let cliente = prompt("Informe a categoria de cliente que você é: \n cliente premium (A) \n cliente ouro (B) \n Cliente diamante (C)").toUpperCase()
let valorCompra = parseFloat(prompt("Qual o valor da compra?"))
let desconto;
switch(cliente){
    case'A':
        alert("Cliente premium: 5% de desconto")
        desconto = 0.05*valorCompra
        alert(`Desconto: ${desconto} reais, valor final: ${valorCompra-desconto} reais`)
        break
    case'B':
        alert("Cliente ouro: 10% de desconto")
        desconto = 0.1*valorCompra
        alert(`Desconto: ${desconto} reais, valor final: ${valorCompra-desconto} reais`)
        break
    case'C':
        alert("Cliente diamante: 15% de desconto")
        desconto = 0.15*valorCompra
        alert(`Desconto: ${desconto} reais, valor final: ${valorCompra-desconto} reais`)
        break
    default:
        alert("Insira um código de cliente válido!!")
}