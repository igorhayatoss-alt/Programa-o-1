//Entrada
let disciplinas = parseInt(prompt("Insira o número de disciplinas:"));
let horasEst = parseFloat(prompt("Insira a quantidade de horas de estudo por dia:"));
let diasEst = parseInt(prompt("Insira o número de dias de estudo:"));

//Processamento
let totHoraDia = disciplinas*horasEst;
let totHoras = totHoraDia*diasEst;

//Saída
alert(`O total de horas estudadas por dia é ${totHoraDia .toFixed(2)}.`);
alert(`O total de horas no período é ${totHoras .toFixed(2)}.`);
