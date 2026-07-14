let A = +prompt("Insira o primeiro número:");
let B = +prompt("Insira o segundo número:");
let sinal = prompt("Insira a operação:");
let mul = A*B;
let div = A/B;
let min = A-B;
let son = A+B;

if(sinal == "*"){
    console.log(`O resultado é ${mul .toFixed(2)}`)
}

else if(sinal == "/"){
    console.log(`O resultado é ${div .toFixed(2)}`)
}

else if(sinal == "-"){
    console.log(`O resultado é ${min .toFixed(2)}`)
}

else if(sinal == "+"){
    console.log(`O resultado é ${son .toFixed(2)}`)
}

else{
    console.log("Bobão, escreve direito >:(")
}