var temperature = Number (prompt("Digite a temperatura atual"))

 if (temperature <= 15 ){
    alert("frio")
}
 else if (temperature >= 15 && temperature <= 25){
    alert("agradavel")
 }
else if (temperature >= 26 && temperature <= 35){
    alert("quente")
}
else if (temperature >= 35 && temperature <= 60){
    alert("muito quente")
}
else{
    alert("temperatura invalida")
}