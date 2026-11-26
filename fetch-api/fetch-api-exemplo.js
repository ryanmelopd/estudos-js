async function buscarUsuarios() {
    try {
        const resposta = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!resposta.ok) {
            throw new Error("Erro ao buscar usuários.");
        }

        const usuarios = await resposta.json();

        const lista = document.querySelector("#lista");

        usuarios.forEach((usuario) => {
            const item = document.createElement("li");

            item.textContent = `${usuario.name} - ${usuario.email}`;

            lista.appendChild(item);
        });

    } catch (erro) {
        console.log(erro.message);
    }
}

buscarUsuarios();