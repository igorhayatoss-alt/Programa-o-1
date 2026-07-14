let idade = ~~prompt("Insira sua idade:");

if(idade <= 12){
    alert("Categoria infantil.")
}
else if(idade >= 13 && idade <= 17){
    alert("Categoria juvenil.")
}
else{
    alert("Categoria adulto.")
}