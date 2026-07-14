let n1 = parseFloat(prompt("Insira sua primeira nota:"));
let n2 = parseFloat(prompt("Insira sua segunda nota:"));
let n3 = parseFloat(prompt("Insira sua terceira nota:"));
let p1 = n1*2;
let p2 = n2*3;
let p3 = n3*5;
let media = (p1+p2+p3)/10;

alert(`Sua média ponderada é ${media .toFixed(2)}`);