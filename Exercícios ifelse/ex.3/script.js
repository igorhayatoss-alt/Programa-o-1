let idade = ~~prompt("Insira sua sua idade:");
let cNh = prompt("Você tem CNH, sim ou não?");

if (idade < 18 && cNh == "não"){
    console.log("Você será enviado para o conselho dutelar.");
}

if (idade >= 18 && cNh == "não"){
    console.log("Você está preso e seu carro será apreendido.");
}
if(idade >= 18 && cNh == "sim"){
    console.log("Liberado!");
}