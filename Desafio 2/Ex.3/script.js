let salarioBase = prompt("Qual o seu atual sálario-base?");
let grat = 50;
let impos = prompt("Quanto é cobrado de imposto do seu sálario-base?");
let salarioImpos = salarioBase/impos;
let salarioMinimp = salarioBase-salarioImpos
let salarioLiq = salarioMinimp+grat
console.log(`Atualmente seu salário liq. é ingual à R$ ${salarioLiq}`);