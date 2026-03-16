let media = parseFloat(prompt("Digite sua média: "));
let passou = media >= 7 ? "Aprovado" : media < 7 && media > 6 ? "Recuperação" : "Reprovado";
alert(passou);