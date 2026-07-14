let conversao = parseInt(prompt('Selecione o tipo de conversão: \n km para metros(1) \n metros para km(2)'))
switch(conversao){
    case 1:
        metros = parseFloat(prompt("Diga a quantidade de km que você deseja converter:"))
        alert(`A quantidade de ${metros} quilometros em metros é de: ${metros * 1000} metros`)
        breal
    case 2:
        km = parseFloat(prompt("Diga a quantidade de metros que você deseja converter:"))
        alert(`A quantidade de ${km} metros em quilômetros é de: ${km/ 1000} km`)
        break
    default:
        alert("Insira um código de conversão valido")
}