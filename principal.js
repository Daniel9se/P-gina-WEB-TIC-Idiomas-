// PRÁCTICA 1: bienvenida mediante una alerta.
function mostrarBienvenida() {
    alert("¡Bienvenido/a a la web de aprendizaje de idiomas!");
}

// PRÁCTICA 2: document.write() en una ventana nueva.
// Se abre desde un clic para que el navegador no bloquee la ventana emergente.
function abrirFichaFrase() {
    var ficha = window.open("", "_blank", "width=480,height=360");

    if (ficha === null) {
        alert("El navegador ha bloqueado la ventana. Permite las ventanas emergentes para esta página.");
        return;
    }

    ficha.document.write(
        "<!DOCTYPE html><html lang='es'><head><meta charset='UTF-8'>" +
        "<title>Frase del día</title></head><body style='font-family:Arial;padding:25px;background:#eef6fb;'>" +
        "<h1>Frase del día</h1><p><strong>Hello, how are you?</strong></p>" +
        "<p>Traducción: Hola, ¿cómo estás?</p><p>Repite la frase en voz alta.</p></body></html>"
    );
    ficha.document.close();

    alert("Frase del día:\nHello, how are you?\nHola, ¿cómo estás?");
}

// PRÁCTICA 3: variables de texto, numéricas y booleanas.
function mostrarDatosSesion() {
    var idioma = "Inglés";
    var minutosEstudio = 20;
    var sesionCompletada = true;

    var mensaje = "Idioma: " + idioma +
        " | Tiempo de estudio: " + minutosEstudio + " minutos" +
        " | ¿Sesión completada?: " + sesionCompletada;

    document.getElementById("resultadoVariables").textContent = mensaje;
}

// PRÁCTICA 4: operación matemática y concatenación de cadenas.
function calcularMaterial() {
    var precio = parseFloat(document.getElementById("precioTarjetas").value);
    var cantidad = parseInt(document.getElementById("cantidadTarjetas").value);

    if (isNaN(precio) || isNaN(cantidad) || precio < 0 || cantidad < 1) {
        document.getElementById("resultadoCoste").textContent =
            "Introduce un precio válido y una cantidad de al menos 1 paquete.";
        return;
    }

    var costeTotal = precio * cantidad;
    document.getElementById("resultadoCoste").textContent =
        "El coste de " + cantidad + " paquetes es " + costeTotal.toFixed(2) + " euros.";
}
