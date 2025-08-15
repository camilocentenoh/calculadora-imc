document.getElementById("formIMC").addEventListener("submit", function(event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);

    if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
        document.getElementById("resultado").innerHTML = "<p>Por favor, ingresa valores válidos.</p>";
        return;
    }

    const imc = peso / (altura * altura);
    let clasificacion = "";
    let recomendacion = "";

    if (imc < 18.5) {
        clasificacion = "Peso bajo";
        recomendacion = "Incluye más proteínas y carbohidratos saludables en tu dieta. Considera una evaluación médica para descartar deficiencias nutricionales";
    } else if (imc >= 18.5 && imc <= 24.9) {
        clasificacion = "Peso normal";
        recomendacion = "Mantén una alimentación balanceada, hidrátate bien y realiza actividad física regular para conservar tu estado de salud.";
    } else {
        clasificacion = "Sobrepeso";
        recomendacion = "Incrementa tu consumo de frutas, verduras y fibra. Realiza ejercicio cardiovascular y de fuerza al menos 3 veces por semana.";
    }

    document.getElementById("resultado").innerHTML = `
        <p><strong>${nombre}</strong>, tu IMC es <strong>${imc.toFixed(2)}</strong>.</p>
        <p>Clasificación: <strong>${clasificacion}</strong></p>
        <p>Recomendación: ${recomendacion}</p>
    `;
});
