const buscarUsuario = new Promise((resolve) => {
    setTimeout(() => {
        resolve("Usuário encontrado!");
    }, 2000);
});

// retorna uma promise
async function executar() {
    const resultado = await buscarUsuario; // aguarda a resolução de uma promise

    console.log(resultado);
}

executar();''