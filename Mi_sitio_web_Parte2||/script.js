alert("Hola desde JavaScript")
console.log("Mensaje en la consola del navegador") ;





// Seleccionamos.el.botón.de-.modo.oscuro
const btonmodo = document.getElementById("btonmodo") ;

// Función para activar o desactivar el modo oscuro
function cambiarModo() {
    Document.body.classlist.toggle("Modo-Oscuro") ;
}

// evento clic para cambiar el modo visual
btonmodo.addEventListener("Clic", cambiarModo) ;