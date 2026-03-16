let temp = parseInt(prompt("Digite a temperatura: "));

switch (true) {
    case (temp > 25):
        alert("Quente");
        break; 
    case (temp >= 18 && temp <= 25):
        alert("Confortável");
        break;
    case (temp < 18):
        alert("Frio");
        break;
    default:
        alert("Valor Inválido")
}
