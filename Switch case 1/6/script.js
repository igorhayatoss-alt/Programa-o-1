let figura = ~~prompt("Insira a fórmula você usará:");
switch(figura){
    case 1:
        let lados = +prompt("Qual o tamanho dos lados do quadrado?");
        let area = lados*lados;
        alert(`Quadrado: ${area .toFixed(2)}.`);
    break;
    case 2:
        let base = +prompt("Qual a base de seu retângulo?");
        let h = +prompt("Qual a altura de seu retângulo?");
        let area2 = base*h;
        alert(`Retângulo: ${area2 .toFixed(2)}.`);
    break;
    case 3:
        let raio = +prompt("Qual o raio do seu círculo?");
        let area3 = 3.14*raio**2;
        alert(`Círculo: ${area3 .toFixed(2)}.`);
    break;
    default:
        alert("Insira uma figura válida bobão >:[");
}