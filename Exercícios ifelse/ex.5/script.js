let altura = +prompt("Insira sua altura:");
let sexo = prompt("Insira seu sexo (Feminino ou Masculino):") .toUpperCase();
let Masculino = (72.7*altura)-58;
let Feminino = (62.1*altura)-44.7;

if(sexo == "Feminino"){
    console.log(`Seu peso ideal seria ${Feminino.toFixed(2)}.`);
}
else if(sexo == "Masculino"){
    console.log(`O seu peso ideal seria ${Masculino.toFixed(2)}.`);
}
else{
    console.log("Este lugar não é pra você seu não binário boboca. >:(");
}