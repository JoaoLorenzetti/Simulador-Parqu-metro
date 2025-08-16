const prompt = require("prompt-sync")()
const moedas = Number(prompt("valor de moedas depositado: "))
let tempo
let valor
if (moedas >= 1.00 && moedas < 1.75) {
    tempo = 30;
    valor = moedas - 1.00;
} else if (moedas >= 1.75 && moedas < 3.00) {
    tempo = 60;
    valor = moedas - 1.75;
} else if (moedas >= 3.00) {
    tempo = 120;
    valor = moedas - 3.00;
} else {
    console.log(`valor insuficiente`)
    return
}

console.log(`Tempo: ${tempo} minutos, Troco: R$ ${valor.toFixed(2)}`);
