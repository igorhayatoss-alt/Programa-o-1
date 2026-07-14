let transporte = prompt("Digite uma letra para o transporte: \n Carro(C) \n Moto(M) \n Bicicleta(B)").toUpperCase();
switch(transporte){
    case 'C':
        alert('É carro')
        break
    case 'M':
        alert("É moto")
        break
    case 'B':
        alert("É bicicleta")
        break
    default:
        alert("Código de transporte inválido!!")
}