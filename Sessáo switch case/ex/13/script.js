let regiao = parseInt(prompt("Qual a sua região?\n nordeste(1) \n centro-oeste(2) \n norte(3) \n sul(4) \n sudeste(5)"))
switch(regiao){
    case 1:
        alert("Nordeste")
        break
    case 2:
        alert("Centro - oeste")
        break
    case 3:
        alert("Norte")
        break
    case 4:
        alert("Sul")
        break
    case 5:
        alert('Sudeste')
        break
    default:
        alert("Qual o seu problema animal!!??? Insira um valor de região válido!!!")
}