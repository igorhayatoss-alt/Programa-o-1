let A = +prompt("Nota 1:");
let B = +prompt("Nota 2:");
let media = (A+B)/2;

if(media >= 7){
    alert(media +"Aprovado.")
}
else if(media >= 5 && media <= 6.9){
    alert(media +"Recuperação.")
}
else{
    alert(media +" Reprovado.")
}