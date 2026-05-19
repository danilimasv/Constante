let usuário = prompt("Digite seu nome: ");
let senha = prompt("Digite sua senha: ");
if (usuário === "admin" && senha === "1234") {
    console.log("Login bem-sucedido");
} else {
    console.log("Acesso negado");
}