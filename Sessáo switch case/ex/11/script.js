let cat = prompt("Insira um valor de categoria: \n Residencial (R) \n Comercial (C) \n Industrial(I)").toUpperCase()
let qt = parseFloat("Insira quantos kWh foram consumidos esse mês")
switch(cat){
    case "R":
        alert(`Residencial: ${qt*0.75} reais`)
        break    
    case 'C':
        alert(`Comercial: ${qt*0.92} reais`)
        break
    case 'I':
        alert(`Industrial: ${qt*0.68} reais`)
        break
    default:
        alert("Insira um código de categoria válida")
}