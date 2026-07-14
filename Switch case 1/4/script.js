let bebida = ~~prompt("Digite o código 1 para água, 2 para refri e 3 para suco:");
switch(bebida){
    case 1:
        alert("Água.");
        break;
    case 2:
        alert("Refrigerante.");
        break;
    case 3:
        alert("Suco.");
        break;
    default:
        alert("Não está disponível.")
}