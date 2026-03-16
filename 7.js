let valor = parseInt(prompt("Digite o valor de sua compra: "));

switch (true) {
    case (valor > 200):
        alert("20% de desconto");
        break; 
    case (valor > 100 && valor <= 200):
        alert("10% de desconto");
        break;
    case (valor <= 100 && valor >= 0):
        alert("sem desconto");
        break;
    default:
        alert("Valor Inválido")
}
