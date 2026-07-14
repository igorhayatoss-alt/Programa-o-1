let tanque = ~~prompt("Insira o tamanho do tanque (em litros):");
let tipo = prompt("Foi gasolina ou etanol?") .toUpperCase();

if(tipo === "gasolina"){
    console.log(`O gasto pra encher o tanque será ${tanque*5.65 .toFixed(2)}.`);
}
else if(tipo === "etanol"){
    console.log(`O gasto pra encher o tanque será ${tanque*4.38 .toFixed(2)}.`);
}
else{
    console.log("Digita um combustível válido burro.");
}