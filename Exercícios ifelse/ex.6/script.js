let valor = +prompt("Insira o valor do kwh:");
let kwhIn = 150;
let kwhFin = ~~prompt("Valor final:");
let kwhDiff = kwhFin-kwhIn
if(kwhDiff<=kwhIn){
    console.log(`O valor é ${kwhDiff*valor .toFixed(2)}.`);
}
else if(kwhDiff>kwhIn){
    let ultrapassa = kwhDiff-kwhIn;
    console.log(`O valor final é ${(kwhIn*valor)+(ultrapassa*valor*1.2)}.`);
}