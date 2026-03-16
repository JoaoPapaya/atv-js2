let escolha = parseInt(prompt("Digite: \n 1 para ver o perfil \n 2 para editar o perfil \n 3 para abrir as configurações \n 4 para sair"));

switch (escolha) {
    case 1:
        alert("Abrindo o Perfil...");
        break; 
    case 2:
        alert("Editando o Perfil...");
        break;
    case 3:
        alert("Abrindo Configurações...");
        break;
    case 4:
        alert("Saindo...");
        break;
    default:
        alert("Valor Inválido")
}
