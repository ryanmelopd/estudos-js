const formulario = document.getElementById("formulario");
const nome = document.getElementById("nome");
const idade = document.getElementById("idade");
const cidade = document.getElementById("cidade");
const resultado = document.getElementById("resultado");

formulario.addEventListener("submit", (event) => {
    event.preventDefault();

    const nomeValor = nome.value.trim();
    const idadeValor = Number(idade.value);
    const cidadeValor = cidade.value;

    if (nomeValor === "" || idade.value === "" || cidadeValor === "") {
        resultado.textContent = "Insira valores válidos!";
        return;
    }

    if (idadeValor <= 0) {
        resultado.textContent = "Digite uma idade válida!";
        return;
    }

    resultado.textContent = `Olá ${nomeValor}, você possui ${idadeValor} anos e mora em ${cidadeValor}.`;
});