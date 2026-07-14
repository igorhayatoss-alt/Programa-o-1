let temp = ~~prompt("Insira a temperatura:");

if(temp < 15){
    alert("Está frio.")
}
else if((temp > 10) && (temp < 28)){
    alert("Está agradável.")
}
else{
    alert("Está quente.")
}