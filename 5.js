let idade = parseInt(prompt("Digite sua idade: "));

switch (true) {
    case (idade >= 18):
        alert("Adulto");
        break; 
    case (idade >= 13 && idade <= 17):
        alert("Adolescente");
        break;
    case (idade <= 12 && idade >= 0):
        alert("Criança");
        break;
    default:
        alert("Valor Inválido")
}
