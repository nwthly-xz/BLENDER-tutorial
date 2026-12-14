
// Mensaje de bienvenida en la consola

console.log("Bienvenido al tutorial de Blender 3D");

function evaluarFase1() {

    let respuestas = ["b", "a", "b"];
    let puntos = 0;

    for (let i = 1; i <= 3; i++) {

        let seleccion = document.querySelector(
            'input[name="p' + i + '"]:checked'
        );

        if (seleccion == null) {
            document.getElementById("resultado").innerHTML =
                "Por favor, responde todas las preguntas.";
            return;
        }

        if (seleccion.value == respuestas[i - 1]) {
            puntos++;
        }
    }

    document.getElementById("resultado").innerHTML =
        "Obtuviste " + puntos + " de 3 respuestas correctas.";

}

function evaluarFase2() {

    let respuestas = ["b", "a", "c"];
    let puntos = 0;

    for (let i = 1; i <= 3; i++) {

        let seleccion = document.querySelector(
            'input[name="p2_' + i + '"]:checked'
        );

        if (seleccion == null) {

            document.getElementById("resultado2").innerHTML =
                "Por favor, responde todas las preguntas.";

            return;
        }

        if (seleccion.value == respuestas[i - 1]) {
            puntos++;
        }

    }

    document.getElementById("resultado2").innerHTML =
        "Obtuviste " + puntos + " de 3 respuestas correctas.";

}

// EVALUACION DE LA FASE 3

function evaluarFase3() {

    let respuestas = ["b", "a", "c"];
    let puntos = 0;

    for (let i = 1; i <= 3; i++) {

        let seleccion = document.querySelector(
            'input[name="p3_' + i + '"]:checked'
        );

        if (seleccion == null) {

            document.getElementById("resultado3").innerHTML =
                "Por favor, responde todas las preguntas.";

            return;
        }

        if (seleccion.value == respuestas[i - 1]) {
            puntos++;
        }

    }

    document.getElementById("resultado3").innerHTML =
        "¡Evaluación finalizada! Obtuviste " +
        puntos + " de 3 respuestas correctas.";

}


// PROGRESO DE LAS EVIDENCIAS

let evidencias = document.querySelectorAll(".evidencia");

evidencias.forEach(function(evidencia) {

    evidencia.addEventListener("change", actualizarProgreso);

});

function actualizarProgreso() {

    let completadas = 0;

    evidencias.forEach(function(evidencia) {

        if (evidencia.checked) {
            completadas++;
        }

    });

    document.getElementById("progreso-evidencias").innerHTML =
        "Has completado " + completadas +
        " de " + evidencias.length + " objetivos.";

}

