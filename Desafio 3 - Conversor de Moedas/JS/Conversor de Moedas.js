let valorAtualDolar; // Declaração global da variável para eu usar em ambas funções
cotacaoDolar(); //Chamada da função para ser a primeira coisa à aparecer na tela

function cotacaoDolar() {
    let valorDolar = window.prompt("Antes de tudo, digite a cotação atual do dólar: ");

    if (valorDolar === null || parseFloat(valorDolar.trim()) === "" || isNaN(parseFloat(valorDolar)) || parseFloat(valorDolar) <= 0) {
        alert("Por favor, digite um valor numérico válido para a cotação do dólar.");
        return cotacaoDolar(); // Chama a função novamente para solicitar uma nova entrada
    }

    valorAtualDolar =  parseFloat(valorDolar); // Retorna o valor para ser usado depois
}



function conversaoDolar() {
    let valorReais = window.prompt("Quantos R$ você tem na carteira? ");

    if (valorReais === null || parseFloat(valorReais.trim()) === "" || isNaN(parseFloat(valorReais)) || parseFloat(valorReais) <= 0) {
        alert("Por favor, digite um valor numérico válido para o valor em reais.");
        return conversaoDolar(); // Chama a função novamente para solicitar uma nova entrada
    }

    let calculoDolar = parseFloat(valorReais) / valorAtualDolar; 
    document.getElementById("resultado").innerText = "Com R$ " + valorReais + " reais, você pode comprar " + calculoDolar + " dólares (USD) na cotação informada.\n";


}