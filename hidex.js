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
        recomendacion = "Aumenta tu ingesta calórica y consulta a un nutricionista.";
    } else if (imc >= 18.5 && imc <= 24.9) {
        clasificacion = "Peso normal";
        recomendacion = "Mantén tu dieta balanceada y actividad física.";
    } else {
        clasificacion = "Sobrepeso";
        recomendacion = "Reduce alimentos ultraprocesados y haz ejercicio regular.";
    }

    document.getElementById("resultado").innerHTML = `
        <p><strong>${nombre}</strong>, tu IMC es <strong>${imc.toFixed(2)}</strong>.</p>
        <p>Clasificación: <strong>${clasificacion}</strong></p>
        <p>Recomendación: ${recomendacion}</p>
    `;
});
