// PRÁCTICA 8: bucle while para crear diez tareas de repaso.
function generarPlan() {
    var tareas = [
        "Repasa cinco palabras nuevas.",
        "Lee una frase en voz alta.",
        "Escucha un minuto de audio.",
        "Escribe una frase corta.",
        "Repasa un verbo.",
        "Practica una pregunta cotidiana.",
        "Aprende una expresión útil.",
        "Vuelve a leer tus apuntes.",
        "Comprueba el significado de una palabra.",
        "Resume lo que has aprendido."
    ];

    var contador = 0;
    var lista = document.getElementById("listaRepaso");
    lista.innerHTML = "";

    while (contador < tareas.length) {
        var elemento = document.createElement("li");
        elemento.textContent = tareas[contador];
        lista.appendChild(elemento);
        contador = contador + 1;
    }
}

// PRÁCTICA 9: función reutilizable llamada desde el evento onclick del botón.
function mostrarConsejo() {
    var consejos = [
        "Estudia un poco cada día en lugar de hacerlo todo de golpe.",
        "Di las palabras en voz alta para practicar la pronunciación.",
        "Anota las expresiones nuevas y úsalas en una frase.",
        "Combina lectura, escucha, escritura y conversación."
    ];

    var posicion = Math.floor(Math.random() * consejos.length);
    document.getElementById("consejoEstudio").textContent = consejos[posicion];
}

// PRÁCTICA 10: lectura del campo mediante getElementsByName(...)[0].value.
function mostrarAsignatura() {
    var asignatura = document.getElementsByName("cuadro1")[0].value;
    var salida = document.getElementById("resultadoAsignatura");

    if (asignatura.trim() === "") {
        salida.textContent = "Escribe primero un idioma o una asignatura.";
    } else {
        salida.textContent = "¡Perfecto! Hoy vas a estudiar: " + asignatura.trim() + ".";
    }
}
