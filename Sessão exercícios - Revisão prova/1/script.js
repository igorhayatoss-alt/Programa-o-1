let idade = +prompt("Idade:");
let aci = +prompt("Acidentes:");
let freios = prompt("true or false:").toLowerCase()

if(idade < 25 || aci > 2){
    if(freios == "true"){
         alert("Perfil de alto risco \n Valor Mensal: R$ 450,00.")
    }
    else{
         alert("Perfil de alto risco \n Valor Mensal: R$ 550,00.")
    }
}
else if((idade >= 25 && aci >= 2) || (idade < 25 && aci == 0)){
    if(freios == "true"){
         alert("Perfil de alto moderado \n Valor Mensal: R$ 270,00.")
    }
    else{
        alert("Perfil de alto moderado \n Valor Mensal: R$ 300,00.")
    }
}
else if(idade <= 25 && aci == 0){
    alert("Perfil de risco baixo \n Valor Mensal: R$ 180,00.")
}
