let escolha = parseInt(prompt("Digite: \n 1 para ver saldo \n 2 para depósito \n 3 para saque \n 4 para sair"));

switch (escolha) {
    case 1:
        alert("Vizualizando o Saldo...");
        break; 
    case 2:
        alert("Depositando...");
        break;
    case 3:
        alert("Sacando...");
        break;
    case 4:
        alert("Saindo...");
        break;
    default:
        alert("Valor Inválido")
}
