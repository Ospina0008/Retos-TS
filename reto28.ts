interface Tarea {
    id: number;
    descripcion: string;
    completada: boolean;
}

const listaTareas: Tarea[] = [
    { id: 1, descripcion: "Configurar el entorno de desarrollo", completada: true },
    { id: 2, descripcion: "Resolver los retos de TypeScript", completada: false },
    { id: 3, descripcion: "Subir cambios al repositorio", completada: false }
];

const idTareaAModificar = 2;
const indiceEncontrado = listaTareas.findIndex(tarea => tarea.id === idTareaAModificar);

if (indiceEncontrado !== -1) {
    // Modificar el estado del objeto usando su índice de forma directa
    listaTareas[indiceEncontrado].completada = true;
    console.log(`La tarea con ID ${idTareaAModificar} ha sido actualizada con éxito.`);
    console.log("Estado actual de la tarea:", listaTareas[indiceEncontrado]);
} else {
    console.log(`No se pudo actualizar: Tarea con ID ${idTareaAModificar} no encontrada.`);
}