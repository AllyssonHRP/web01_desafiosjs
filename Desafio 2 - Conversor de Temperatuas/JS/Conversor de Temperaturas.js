function converterTemperatura() {

    let temperatura = window.prompt("Digite uma temperatura em graus Celsius: ");

    if (temperatura === null || temperatura.trim() === "" || isNaN(parseFloat(temperatura))) {
        alert("Por favor, digite um valor numérico válido para a temperatura.");
        return converterTemperatura(); // Chama a função novamente para solicitar uma nova entrada
    }
    else {
        let grausFahrenheit = (parseFloat(temperatura) * 9 / 5) + 32;
        let grausKelvin = (parseFloat(temperatura) + 273.15);

        document.getElementById("resultado").innerHTML = `A temperatura de ${temperatura} °C é:`;

        document.getElementById("resultadoConversoes").innerHTML =
            `${grausFahrenheit}°F (Fahrenheit)<br>` +
            `${grausKelvin}°K (Kelvin)<br>`

    }
}
