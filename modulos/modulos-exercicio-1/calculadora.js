function somar(a, b) {
    console.log(`${a} + ${b} = `+ (a + b))
}

function subtrair(a, b) {
    console.log(`${a} - ${b} = `+ (a - b))
}

function multiplicar(a, b) {
    console.log(`${a} * ${b} = `+ a * b)
}

function dividir(a, b) {
    if (b != 0) {
        console.log(`${a} / ${b} = `+ a / b)
    } else {
        console.log("Não é possível realizar uma divisão por 0")
    }
}

export { somar, subtrair, multiplicar, dividir };
