interface TareaPendiente {
    idTarea: number;
    descripcion: string;
    completada: boolean;
}

const misTareasDelDia: TareaPendiente[] = [
    { idTarea: 1, descripcion: "Configurar el entorno de desarrollo", completada: true },
    { idTarea: 2, descripcion: "Resolver los retos de TypeScript", completada: false },
    { idTarea: 3, descripcion: "Subir cambios al repositorio", completada: false }
];

const idAModificar = 2;
// Usamos el nuevo nombre de propiedad 'idTarea'
const indiceTarea = misTareasDelDia.findIndex(t => t.idTarea === idAModificar);

if (indiceTarea !== -1) {
    // Modificación directa sobre el arreglo usando el índice encontrado
    misTareasDelDia[indiceTarea].completada = true;
    console.log(`La tarea con ID ${idAModificar} ha sido actualizada con éxito.`);
    console.log("Estado actual de la tarea:", misTareasDelDia[indiceTarea]);
} else {
    console.log(`No se encontró la tarea con ID ${idAModificar}.`);
}