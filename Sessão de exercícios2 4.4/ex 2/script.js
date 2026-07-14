let L1 = +prompt("Insira a área do primeiro lado.");
let L2 = +prompt("Insira a área do segundo lado.");
let L3 = +prompt("Insira a área do terceiro lado.");

if(L1 == L2 == L3){
    alert('Equilátero.');
}
else if((L1 == L2) || (L2 == L3) || (L1 == L3)){
    alert('Isósceles.');
}  
else{
    alert('Escaleno.')
}