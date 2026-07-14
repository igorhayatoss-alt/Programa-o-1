//Entrada
let volumeIni = parseFloat(prompt("Insira o volume inicial:"));
let litrosHora = parseFloat(prompt("Insira quantos litros são adicionados por hora:"));
let tempAbs = parseFloat(prompt("Insira o tempo de abastecimento:"));

//Processamento
let litroAd = litrosHora*tempAbs;
let volumeFinalite = volumeIni+litroAd;

//Saída
alert(`O volume de água final que terá no reservatório é ${volumeFinalite .toFixed(2)}.`);
