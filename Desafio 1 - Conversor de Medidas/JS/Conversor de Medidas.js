function calculoDistancia() {
    let distancia = window.prompt("Digite uma distância em metros: ");

    if (distancia === null || distancia.trim() === "" || isNaN(parseFloat(distancia)) || parseFloat(distancia) <= 0) {
        alert("Por favor, digite um valor numérico válido para a distância.");
        return calculoDistancia(); // Chama a função novamente para solicitar uma nova entrada
    }

    document.getElementById("resultado").innerText = "A distância de " + distancia + " metros, corresponde a...  \n" 

    document.getElementById("resultadoConversoes").innerText =
        (parseFloat(distancia) / 1000) + " quilômetros (km)\n" +
        (parseFloat(distancia) / 100) + " hectômetros (hm)\n" +
        (parseFloat(distancia) / 10) + " decâmetros (dam)\n" +
        (parseFloat(distancia) * 10) + " decímetros (dm)\n" +
        (parseFloat(distancia) * 100) + " centímetros (cm)\n" +
        (parseFloat(distancia) * 1000) + " milímetros (mm)\n"

}
