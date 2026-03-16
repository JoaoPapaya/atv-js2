let usuario = prompt("Digite seu username: ");
let senha = prompt("Digite sua senha: ");
let uhash = "admin";
let shash = "1234"

if(usuario == uhash && senha == shash){
    alert("Logado com Sucesso!");
}else{
    alert("Erro no Login");
}