let A = +prompt("Lado A:");
let B = +prompt("Lado B:");
let C = +prompt("Lado C:");

if((A+B>C) && (C+B>A) && (C+A>B)){
    alert("Forma um triângulo.")
}
else{
    alert("Não forma um triângulo.")
}