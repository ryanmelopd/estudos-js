const titulo = document.getElementById("titulo");
const paragrafo = document.getElementById("paragrafo");
const novoParagrafo = document.createElement("p");

titulo.textContent = "Novo título";
paragrafo.textContent = "Novo parágrafo";
novoParagrafo.textContent = "Novo parágrafo 2";

document.body.appendChild(novoParagrafo)