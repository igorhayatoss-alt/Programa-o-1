let valor = +prompt("Valor bruto:");
let fide = prompt("Ouro/Prata/Bronze.");
let cupom = prompt("true/false.").toLowerCase();

if(fide == "Ouro"){
    let valor = valor*0.85;
    if(valor >= 150){
        alert(`Valor = R$${valor .toFixed(2)} \n
            Frete grátis`)
    }
    else{
        alert(`Valor = R$${valor .toFixed(2)} \n
            Frete R$10,00`)
    }
}
else if(fide =="Prata"){
    let valor = valor*0.90;
    if(valor >= 250 && cupom == "false"){
        alert(`Valor = R$${valor .toFixed(2)} \n
            Frete grátis`)
    }
    else if(valor >= 250 && cupom == "true"){
        let valor = valor*0.95;
        alert(`Valor = R$${valor .toFixed(2)} \n
            Frete grátis`)
    }
    else{
        alert(`Valor = R$${valor .toFixed(2)} \n
            Frete R$20,00`)
    }
}
else{
    if(cupom == true){
        let valor = valor*0.95;
        alert(`Valor = R$${valor .toFixed(2)} \n
            Frete R$30,00`)
    }
    else{
        alert(`Valor = R$${valor .toFixed(2)} \n
            Frete RS30,00`)
    }
}