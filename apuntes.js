// PRÁCTICA 5: prompt() captura el nombre y personaliza el saludo.
function pedirNombre() {
    var nombreUsuario = prompt("¿Cómo te llamas?");

    if (nombreUsuario === null || nombreUsuario.trim() === "") {
        document.getElementById("saludoPersonalizado").textContent =
            "No has escrito ningún nombre. Puedes intentarlo de nuevo.";
    } else {
        document.getElementById("saludoPersonalizado").textContent =
            "Hello, " + nombreUsuario.trim() + "! ¡Vamos a aprender inglés!";
    }
}

// PRÁCTICA 6: Math.random() y Math.round() eligen una flashcard al azar.
function crearFlashcard() {
    var palabras = [
        ["Hello", "Hola"],
        ["Goodbye", "Adiós"],
        ["Please", "Por favor"],
        ["Thank you", "Gracias"],
        ["Good morning", "Buenos días"],
        ["Book", "Libro"],
        ["School", "Escuela"],
        ["Friend", "Amigo/a"],
        ["Water", "Agua"],
        ["House", "Casa"],
        ["Family", "Familia"]
    ];

    var numeroAleatorio = Math.round(Math.random() * 10);
    var palabra = palabras[numeroAleatorio];

    document.getElementById("tarjetaAleatoria").innerHTML =
        "<strong>" + palabra[0] + "</strong><span>" + palabra[1] + "</span>";
}

// PRÁCTICA 7: parseInt() convierte la respuesta a número y if/else evalúa el resultado.
function comprobarResultado() {
    var aciertos = parseInt(prompt("¿Cuántas respuestas correctas has conseguido? (0-10)"), 10);
    var salida = document.getElementById("resultadoNivel");

    if (isNaN(aciertos) || aciertos < 0 || aciertos > 10) {
        salida.textContent = "Introduce un número entero entre 0 y 10.";
    } else if (aciertos >= 6) {
        salida.textContent = "¡Buen trabajo! Has alcanzado el objetivo de repaso.";
    } else {
        salida.textContent = "Todavía puedes mejorar. Repasa los apuntes y vuelve a intentarlo.";
    }
}
