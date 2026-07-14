let codigo = ~~prompt("Insira o código do produto:");
switch(codigo){
    case 100:
        alert("Mouse. R$50.");
        break;
    case 200:
        alert("Teclado. R$80.");
        break;
    case 300:
        alert("Monitor. R$900.");
        break;
    default:
        alert("Código inválido.")
}