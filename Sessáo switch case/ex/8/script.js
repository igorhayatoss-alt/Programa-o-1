let curso = parseInt(prompt("Curso: Agro(1), Info(2), Quim(3)"));
switch(curso){
    case 1:
        alert("É agropecuária")
        break;
    case 2:
        alert("É Informática")
        break
    case 3:
        alert("É química")
        break
    default:
        alert("Código inválido, insira um código de curso real!!")
}