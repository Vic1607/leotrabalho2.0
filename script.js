const form = document.getElementById("formCadastro");
const mensagem = document.getElementById("mensagem");
const lista = document.getElementById("listaAlunos");
form.addEventListener("submit", function (evento) {
evento.preventDefault();
const nome = document.getElementById("nome").value;
const idade = document.getElementById("idade").value;
    if (idade < 18) {
mensagem.textContent = "Aluno menor de idade não pode ser cadastrado.";

mensagem.style.color = "red";
} else {
mensagem.textContent = "Aluno cadastrado com sucesso!";
mensagem.style.color = "green";
    const item = document.createElement("li");
item.textContent = nome + " - " + idade + " anos";
lista.appendChild(item);
form.reset();
}


});