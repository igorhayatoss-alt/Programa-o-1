let numberMayDay = parseFloat(prompt("Insira a quantidade de dias de uso por mês:"));
let useHours = parseFloat(prompt("Insira a quantidade de horas por dia:"));
let consuEquip = parseFloat(prompt("Insira o consumo por hora do equipamento:"));
let custoKwh = parseFloat(prompt("Insira o preço KWH hora:"));
let taxaFixa = parseFloat(prompt("Insira a taxa fixa de manutenção:"));
let totHora = numberMayDay*useHours;
let consuTot = totHora*consuEquip;
let precoEner = consuTot*custoKwh;
let taxa = taxaFixa/100;
let tarifaço = precoEner*taxa;
let precoTot = precoEner+tarifaço;

alert(`O total de horas de uso é ${totHora .toFixed(2)} \n
O consumo de energia total foi ${consuTot .toFixed(2)} \n
O custo de energia foi de R$ ${precoEner . toFixed(2)} \n
O custo total de operação mensal é de R$ ${precoTot .toFixed(2)}`);