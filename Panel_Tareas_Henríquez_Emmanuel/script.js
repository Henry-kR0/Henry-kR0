const tarea = document.getElementById("tarea");
const responsable = document.getElementById("responsable");
const prioridad = document.getElementById("prioridad");
const boton = document.getElementById("btnAgregar");
const mensaje = document.getElementById("mensaje");
const tabla = document.getElementById("tablaTareas");

boton.addEventListener("click", function () {

    // VALIDACIÓN
    if (
        tarea.value === "" ||
        responsable.value === "" ||
        prioridad.value === ""
    ) {
        mensaje.textContent = "Complete todos los campos.";
        mensaje.style.color = "red";
        return;
    }

    // VALIDAR QUE LA TAREA TENGA 5 CARACTERES MINÍMO
    if (tarea.value.length < 5) {
    mensaje.textContent = "La tarea debe tener al menos 5 caracteres.";
    mensaje.style.color = "red";
    return;
}

    // CREAR FILA
    const fila = document.createElement("tr");

    // CLASE SEGÚN PRIORIDAD
    let clasePrioridad = "";

    if (prioridad.value === "Alta"){
        clasePrioridad = "alta";
    } 
    else if (prioridad.value === "Media"){
        clasePrioridad = "media";
    } 
    else{
        clasePrioridad = "baja";
    }

    // CONTENIDO DE LA FILA
    fila.innerHTML = `
        <td>${tarea.value}</td>
        <td>${responsable.value}</td>
        <td class="${clasePrioridad}">${prioridad.value}</td>
        <td>Pendiente</td>
    `;

    // AGREGAR A LA TABLA
    tabla.appendChild(fila);

    // MENSAJE DE ÉXITO
    mensaje.textContent = "Tarea agregada correctamente.";
    mensaje.style.color = "green";

    // LIMPIAR CAMPOS
    tarea.value = "";
    responsable.value = "";
    prioridad.value = "";
});

const btnLimpiar = document.getElementById("btnLimpiar");

btnLimpiar.addEventListener("click", function () {
    tabla.innerHTML = "";
    mensaje.textContent = "Tabla limpiada.";
    mensaje.style.color = "orange";
});