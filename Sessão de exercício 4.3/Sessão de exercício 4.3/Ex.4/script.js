let horasPed = parseFloat(prompt("Quantas horas o pedreiro irá trabalhar?"));
let horasPin = parseFloat(prompt("Quantas horas o pintor irá trabalhar?"));
let preçoPedTot = 20.67*horasPed
let preçoPinTot = 16.76*horasPin
let preçoPedPin = preçoPedTot+preçoPinTot

alert(`O custo do trabalho do pedreiro é de R$ ${preçoPedTot .toFixed(2)}. \n
O custo do trabalho do pintor é de R$ ${preçoPinTot .toFixed(2)}. \n
O custo total dos dois serventes será de R$ ${preçoPedPin .toFixed(2)}.`);

console.log(`O custo do trabalho do pedreiro é de R$ ${preçoPedTot .toFixed(2)}. \n
O custo do trabalho do pintor é de R$ ${preçoPinTot .toFixed(2)}. \n
O custo total dos dois serventes será de R$ ${preçoPedPin .toFixed(2)}.`);