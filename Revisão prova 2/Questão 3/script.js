//Entrada
let entregas = parseInt(prompt("Insira o número de entregas realizadas:"));
let tempMin = parseFloat(prompt("Insira o tempo de médio por entrega(Minutos):"));
let consumo = parseFloat(prompt("Insira o consumo médio de cosbustível por entrega:"));
let preco = parseFloat(prompt("Insira o preço do combustível:"));

//Processamento
let tempHora = tempMin/60;
let tempoTot = entregas*tempHora;
let consumoTot = consumo*entregas;
let custoTotal = consumoTot*preco;
let custoMedioEntrega = custoTotal/entregas;

//Saída
alert(`O tempo total (em horas) é de ${tempoTot .toFixed(2)}.`);
alert(`O consumo total (litros) é ${consumoTot .toFixed(2)}.`);
alert(`O custo total é de R$ ${custoTotal .toFixed(2)}.`);
alert(`O custo médio por entrega é R$ ${custoMedioEntrega .toFixed(2)}.`);