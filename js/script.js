function multiplicar() {
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);

    if (isNaN(num1) || isNaN(num2)) {
        document.getElementById("resultado").innerText = "Por favor ingresa dos numeros.";
    } else {
        let producto = num1 * num2;
        document.getElementById("resultado").innerText = "Resultado: " + producto;
    }
}

function borrar() {
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    document.getElementById("resultado").innerText = "";
}
