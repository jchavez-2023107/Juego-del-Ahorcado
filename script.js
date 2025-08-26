// Función para actualizar el mensaje de la página de inicio.
function actualizarMensaje() {
    // Obtiene el valor del input con el id "player-name"
    let playerName = document.getElementById("player-name").value;
    
    // Si el nombre del jugador está vacío, se asigna un string vacío
    if (!playerName) {
        playerName = "";
    }

    // Actualiza el texto del elemento con id "welcome-text" con un mensaje personalizado
    document.getElementById("welcome-text").textContent = `Bienvenido al juego del ahorcado, ${playerName}`;
}

window.onload = function() {
    // Cuando la página se haya cargado completamente, se inicia el juego
    iniciarJuego();
};

// Función para iniciar el juego
function iniciarJuego() {
    // Muestra el contenedor principal del juego
    document.getElementById("game-container").style.display = "block";
    
    // Inicializa el contenedor de letras usadas con un texto inicial
    document.getElementById("used-letters-container").textContent = "Letras usadas: "; 

    // Dibuja la horca en el canvas
    dibujarHorca();
    
    // Muestra los guiones que representan la palabra secreta
    mostrarPalabra();
    
    // Genera los botones de las letras del alfabeto
    generarBotonesLetras();
}


const palabras = [
    "manzana", "carro", "guitarra", "computadora", "perro", 
    "elefante", "bicicleta", "helicoptero", "reloj", "avion",
    "canguro", "cuchillo", "mariposa", "camioneta", "cerebro",
    // En la siguiente línea está el espacio para seguir agregando palabras
    //"parangaricutirimicuaro"
];

let palabraSecreta = palabras[Math.floor(Math.random() * palabras.length)].toUpperCase();
let palabraGuiones = Array(palabraSecreta.length).fill("_");
let letrasUsadas = [];
let letrasIncorrectas = [];
let vidasRestantes = 7;

// Mostramos los guiones de la palabra
function mostrarPalabra() {
    // Muestra los guiones que representan las letras de la palabra secreta en el HTML
    const wordContainer = document.getElementById("word-container");
    wordContainer.textContent = palabraGuiones.join(" ");
}


// Función para dibujar los botones de letras
function generarBotonesLetras() {
    const letras = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";
    const lettersContainer = document.getElementById("letters-container");

    lettersContainer.innerHTML = ''; // Limpiar botones anteriores

    for (let letra of letras) {
        let button = document.createElement("button");
        button.textContent = letra;
        button.setAttribute('data-letter', letra); // Agregar atributo data-letter
        button.addEventListener("click", () => manejarLetra(letra));
        button.disabled = letrasUsadas.includes(letra);
        lettersContainer.appendChild(button);
    }
}


// Función para manejar la letra seleccionada
// Llama a esta función dentro de manejarLetra y verificarFinDeJuego
function manejarLetra(letra) {
    if (!letrasUsadas.includes(letra) && vidasRestantes > 0) {
        letrasUsadas.push(letra);

        if (palabraSecreta.includes(letra)) {
            for (let i = 0; i < palabraSecreta.length; i++) {
                if (palabraSecreta[i] === letra) {
                    palabraGuiones[i] = letra;
                }
            }
        } else {
            vidasRestantes--;
            actualizarDibujo();
        }

        mostrarPalabra();
        mostrarLetrasUsadas();
        actualizarVidasYFallos();  // Aquí se actualizan las vidas y fallos

        verificarFinDeJuego();

        if (vidasRestantes > 0 && palabraGuiones.join("") !== palabraSecreta) {
            const button = document.querySelector(`#letters-container button[data-letter='${letra}']`);
            if (button) {
                button.disabled = true;
                button.classList.add('used');
            }
        }
    }
}



// Función para mostrar letras Usadas
function mostrarLetrasUsadas() {
    const usedLettersContainer = document.getElementById("used-letters-container");
    usedLettersContainer.textContent = `Letras usadas: ${letrasUsadas.join(" ")}`;
}

// Dibujar la horca desde el inicio
function dibujarHorca() {
    const canvas = document.getElementById("hangman-canvas");
    const ctx = canvas.getContext("2d");

    ctx.beginPath();
    ctx.moveTo(50, 180); // Base izquierda
    ctx.lineTo(350, 180); // Base derecha
    ctx.moveTo(100, 180); // Poste
    ctx.lineTo(100, 20);
    ctx.lineTo(200, 20); // Brazo superior
    ctx.lineTo(200, 30); // Cuerda
    ctx.stroke();
}

// Función para actualizar el dibujo en base a los fallos restantes
function actualizarDibujo() {
    const canvas = document.getElementById("hangman-canvas");
    const ctx = canvas.getContext("2d");

    // Limpiar el canvas antes de redibujar
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Redibujar la horca
    dibujarHorca();

    switch(vidasRestantes) {
        case 6:
            dibujarCabeza(ctx);
            break;
        case 5:
            dibujarCabeza(ctx);
            dibujarBrazoIzquierdo(ctx);
            break;
        case 4:
            dibujarCabeza(ctx);
            dibujarBrazoIzquierdo(ctx);
            dibujarBrazoDerecho(ctx);
            break;
        case 3:
            dibujarCabeza(ctx);
            dibujarBrazoIzquierdo(ctx);
            dibujarBrazoDerecho(ctx);
            dibujarTorso(ctx);
            break;
        case 2:
            dibujarCabeza(ctx);
            dibujarBrazoIzquierdo(ctx);
            dibujarBrazoDerecho(ctx);
            dibujarTorso(ctx);
            dibujarPiernaIzquierda(ctx);
            break;
        case 1:
            dibujarCabeza(ctx);
            dibujarBrazoIzquierdo(ctx);
            dibujarBrazoDerecho(ctx);
            dibujarTorso(ctx);
            dibujarPiernaIzquierda(ctx);
            dibujarPiernaDerecha(ctx);
            break;
        case 0:
            dibujarCabeza(ctx);
            dibujarBrazoIzquierdo(ctx);
            dibujarBrazoDerecho(ctx);
            dibujarTorso(ctx);
            dibujarPiernaIzquierda(ctx);
            dibujarPiernaDerecha(ctx);
            dibujarAhorcado(ctx);
            break;
    }
}

// Funciones para dibujar partes del ahorcado en el canvas
function dibujarCabeza(ctx) {
    ctx.beginPath();
    ctx.arc(200, 50, 20, 0, Math.PI * 2, true); // Cabeza
    ctx.stroke();
}

function dibujarBrazoIzquierdo(ctx) {
    ctx.beginPath();
    ctx.moveTo(200, 70); // Punto de inicio del brazo
    ctx.lineTo(170, 100); // Punto final del brazo
    ctx.stroke();
}

function dibujarBrazoDerecho(ctx) {
    ctx.beginPath();
    ctx.moveTo(200, 70); // Punto de inicio del brazo
    ctx.lineTo(230, 100); // Punto final del brazo
    ctx.stroke();
}

function dibujarTorso(ctx) {
    ctx.beginPath();
    ctx.moveTo(200, 70); // Punto de inicio del torso
    ctx.lineTo(200, 150); // Punto final del torso
    ctx.stroke();
}

function dibujarPiernaIzquierda(ctx) {
    ctx.beginPath();
    ctx.moveTo(200, 150); // Punto de inicio de la pierna
    ctx.lineTo(170, 180); // Punto final de la pierna
    ctx.stroke();
}

function dibujarPiernaDerecha(ctx) {
    ctx.beginPath();
    ctx.moveTo(200, 150); // Punto de inicio de la pierna
    ctx.lineTo(230, 180); // Punto final de la pierna
    ctx.stroke();
}

function dibujarAhorcado(ctx) {
    ctx.beginPath();
    ctx.moveTo(200, 30); // Cuerda que cuelga la cabeza
    ctx.lineTo(200, 0);
    ctx.stroke();
}

function actualizarVidasYFallos() {
    document.getElementById("vidas-restantes").textContent = vidasRestantes;
    document.getElementById("conteo-fallos").textContent = 7 - vidasRestantes;
}

// Función para mostrar el botón "Jugar de nuevo"
function mostrarBotonReiniciar() {
    const restartButton = document.getElementById("restart-game");
    restartButton.style.display = "block";
    restartButton.addEventListener("click", function() {
        location.reload(); // Recarga la página
    });
}

// Verificar si el juego ha terminado
function verificarFinDeJuego() {
    let playerName = document.getElementById("player-name").value;
    if (!playerName) {
        playerName = "";
    }

    if (palabraGuiones.join("") === palabraSecreta) {
        if (playerName) {
            document.getElementById("message").textContent = `¡Felicidades, ${playerName}, ganaste!`;
        } else {
            document.getElementById("message").textContent = '¡Felicidades, ganaste!';
        }
        document.body.classList.add('ganar');
        deshabilitarBotones();
        aplicarClase('ganar');
        mostrarBotonReiniciar(); // Mostrar el botón "Jugar de nuevo"
    } else if (vidasRestantes === 0) {
        if (playerName) {
            document.getElementById("message").innerHTML = `La palabra correcta era: ${palabraSecreta}.<br>${playerName}, perdiste. Más suerte la próxima vez.`;
        } else {
            document.getElementById("message").innerHTML = `La palabra correcta era: ${palabraSecreta}.<br>Perdiste. Más suerte la próxima vez.`;
        }
        document.body.classList.add('perder');
        deshabilitarBotones();
        aplicarClase('perder');
        mostrarBotonReiniciar(); // Mostrar el botón "Jugar de nuevo"
    }
}


function aplicarClase(clase) {
    const buttons = document.querySelectorAll("#letters-container button");
    buttons.forEach(button => {
        button.classList.remove('used'); // Eliminamos la clase 'used'
        button.classList.add(clase); // Agregamos la clase 'ganar' o 'perder'
    });
}

// Deshabilitar todos los botones de letras
function deshabilitarBotones() {
    const buttons = document.querySelectorAll("#letters-container button");
    buttons.forEach(button => button.disabled = true);
}
