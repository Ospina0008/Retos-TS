interface AlumnoCurso {
    nombre: string;
    nota: number;
}

const alumnos: AlumnoCurso[] = [
    { nombre: "Miguel", nota: 8.5 },
    { nombre: "Elena", nota: 7.0 },
    { nombre: "Jorge", nota: 9.2 },
    { nombre: "Sofía", nota: 6.5 }
];

// Comprobar si todos los alumnos tienen una nota mayor o igual a 6
const todosAprobados = alumnos.every(alumno => alumno.nota >= 6);

console.log("Evaluación del grupo:");
if (todosAprobados) {
    console.log("Todos los alumnos del curso han aprobado.");
} else {
    console.log("Existen alumnos que no alcanzaron la nota mínima.");
}