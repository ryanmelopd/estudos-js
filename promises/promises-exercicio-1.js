let saldo = 100;
let valorSaque = 50;

const validacaoSaque = new Promise((resolve, reject) => {
    setTimeout(() => {

    
        if (saldo >= valorSaque) {
            resolve("Saque realizado!")
            saldo = saldo - valorSaque;
        } else {
            reject("Saque inválido!")
        }


    }, 1000);
})

validacaoSaque
    .then((resultado) => {
        console.log(resultado);
    })
    .catch((erro) => {
        console.log(erro);
    })