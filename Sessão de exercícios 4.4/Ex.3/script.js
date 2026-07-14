let pesoAtual = parseFloat(prompt("Insira seu peso atual:"));
let pesoGordo = pesoAtual + (pesoAtual * 0.15);
let pesoMagro = pesoAtual - (pesoAtual * 0.2);

alert(`O seu será de ${pesoGordo.toFixed(2)}caso você engorde 15%. /n
O seu peso será de ${pesoMagro.toFixed(2)} caso você emagreça 20%.`);
