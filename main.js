// Esperamos a que el DOM esté completamente cargado
document.addEventListener("DOMContentLoaded", () => {
    
    // Escuchamos los clics a nivel global en el documento (Delegación de eventos)
    document.addEventListener("click", (event) => {
        
        // Verificamos si el elemento clickeado es un botón de copiar
        const boton = event.target.closest(".btn-copy");
        
        if (boton) {
            // Capturamos el string guardado en el atributo personalizado 'data-copy'
            const textoACopiar = boton.getAttribute("data-copy");
            
            // Ejecutamos la función encargada de interactuar con el sistema
            ejecutarCopiado(textoACopiar, boton);
        }
    });
});

/**
 * Maneja la API del Portapapeles y el feedback visual del UI
 * @param {string} texto - El contenido de texto a copiar.
 * @param {HTMLElement} elementoBoton - El nodo del botón que fue presionado.
 */
function ejecutarCopiado(texto, elementoBoton) {
    // navigator.clipboard es una API moderna basada en Promesas (Asíncrona)
    navigator.clipboard.writeText(texto)
        .then(() => {
            // --- FLUJO EXITOSO ---
            // Guardamos el texto original del botón para restaurarlo después
            const textoOriginal = elementoBoton.innerText;
            
            // Cambiamos el estado visual inyectando la clase CSS y modificando el texto
            elementoBoton.innerText = "¡Copiado! ✓";
            elementoBoton.classList.add("success");
            
            // Bloqueamos temporalmente el botón para evitar clics repetitivos innecesarios
            elementoBoton.style.pointerEvents = "none";
            
            // Usamos un temporizador para revertir los cambios a los 2 segundos (2000ms)
            setTimeout(() => {
                elementoBoton.innerText = textoOriginal;
                elementoBoton.classList.remove("success");
                elementoBoton.style.pointerEvents = "auto"; // Rehabilitamos el botón
            }, 2000);
        })
        .catch((err) => {
            // --- FLUJO DE ERROR ---
            // Por si el navegador bloquea los permisos del portapapeles
            console.error("No se pudo copiar el texto de forma automática: ", err);
            elementoBoton.innerText = "Error al copiar ✗";
        });
}