let numeroPag = parseFloat(prompt("Insira o número de páginas deste material:"))
let copias =  parseFloat(prompt("Insira o número de cópias:"));
let custoPag = parseFloat(prompt("Insira o custo de cada impressão:"))
let percent = parseFloat(prompt("Insira a porcentagem da taxa adicional:"));
let paginasImpre = numeroPag*copias;
let precoParc = paginasImpre*custoPag;
let taxado = percent/100;
let taxinha = precoParc*taxado;
let precoTotal = precoParc+taxinha;

alert(`O total de páginas impressas serão ${paginasImpre .toFixed(2)}`);
alert(`O custo base das impressões é R$ ${precoParc}`);
alert(`O valor da taxa de impressão será de R$ ${taxinha .toFixed(2)}`);
alert(`O valor final da impressão é R$ ${precoTotal .toFixed(2)}`);