/**
 * 1. EL DICCIONARIO DE DATOS (LA FUENTE DE LA VERDAD)
 * Aquí vinculas el "ID" que irá en el código QR con la "Ruta" del archivo de audio.
 */
const baseDeDatosAudios = {
    "prologo": "audios/prologo.mp3",
    "Prueba2": "audios/Prueba.mp3",
};

/**
 * 2. LÓGICA DE INICIALIZACIÓN
 * Esta función se ejecuta tan pronto como la página carga.
 */
function inicializarReproductor() {
    const contenedor = document.getElementById('contenedor-principal');
    
    // A. Extraer el parámetro "id" de la URL (ej: ?id=prologo)
    const parametrosUrl = new URLSearchParams(window.location.search);
    const idSolicitado = parametrosUrl.get('id');

    // B. Validar si se ha enviado un ID en la URL
    if (!idSolicitado) {
        mostrarError(contenedor, "Error: No se ha escaneado un código QR válido (Falta el identificador).");
        return;
    }

    // C. Validar si el ID existe en nuestra base de datos
    const rutaAudio = baseDeDatosAudios[idSolicitado];
    
    if (!rutaAudio) {
        mostrarError(contenedor, `Error: El material de audio "${idSolicitado}" no existe en la base de datos.`);
        return;
    }

    // D. Si todo es correcto, crear el reproductor nativo
    crearReproductor(contenedor, rutaAudio);
}

/**
 * 3. FUNCIONES DE INTERFAZ (DOM)
 */
function mostrarError(contenedor, mensaje) {
    contenedor.innerHTML = `<h3 style="color: #d9534f;">${mensaje}</h3>`;
    console.error(mensaje); // Buena práctica: registrar el error en la consola
}

function crearReproductor(contenedor, ruta) {
    // Limpiar el mensaje de "Cargando..."
    contenedor.innerHTML = ''; 

    // Crear la etiqueta <audio> dinámicamente
    const elementoAudio = document.createElement('audio');
    elementoAudio.controls = true; // Muestra los controles nativos (play, pausa, volumen)
    elementoAudio.src = ruta;      // Asigna la ruta del archivo
    
    // Texto descriptivo opcional para el usuario
    const textoDescriptivo = document.createElement('p');
    textoDescriptivo.innerText = "Escucha el material complementario:";

    // Agregar los elementos a la pantalla
    contenedor.appendChild(textoDescriptivo);
    contenedor.appendChild(elementoAudio);
}

// Ejecutar el script
inicializarReproductor();
