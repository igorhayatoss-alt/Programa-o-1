let regiao = prompt("Insira sua região, S, N, SE, CO, NE:").toUpperCase();
switch(regiao){
    case'S':
       alert("Sul: R$20,00");
    break;
    case'N':
       alert("Norte: R$45,00");
    break;
    case'SE':
       alert("Sudeste: R$25,00");
    break;
    case'CO':
       alert("Centro-Oeste: R$35,00");
    break;
    case'NE':
       alert("Nordeste: R$40,00");
    break;
    default:
        alert("Não válida");
}