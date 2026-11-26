let saldo = 150;
let saque = 100;

const sacar = new Promise((resolve, reject) => {
    setTimeout(() => {

        if (saldo >= saque) {
            resolve("Saque realizado!")
            saldo = saldo - saque;
        } else {
            reject("Saque inválido!")
        }

    }, 1000);
})

async function executar() {
    
    try {
        const resultado = await sacar;
        console.log(resultado);
    } catch (erro) {
        console.log(erro);
    } finally {
        console.log("Sistema encerrado.");
    }

}

executar();