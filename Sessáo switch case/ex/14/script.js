let comando = ~~prompt("1... 2... 3...");

switch(comando){
    case 1:
        alert("Seu saldo é de R$1.000,00.");
    break;
    case 2:
        let saque = +prompt("Insira o valor de saque:");
        if(saque <= 1000){
            alert("Saldo suficiente.")
        }
        else{
            alert("Saldo insuficiente.")
        }
    case 3:
        let depo = +prompt("Insira a quantidade de depósito:")+1000;
        alert(`O seu saldo atual é R$${depo .toFixed(2)}.`);
}