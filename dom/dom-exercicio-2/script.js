let numero = document.getElementById("numero");
const incrementar = document.getElementById("incrementar");
const decrementar = document.getElementById("decrementar");
const zerar = document.getElementById("zerar");
let contadorN = 0;

incrementar.addEventListener("click", function() {
    contadorN++;
    numero.textContent = contadorN;

})

decrementar.addEventListener("click", function() {
    contadorN--;
    numero.textContent = contadorN;
})

zerar.addEventListener("click", function() {
    contadorN = 0;
    numero.textContent = contadorN;
})