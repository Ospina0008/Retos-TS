// Interfaz base obligatoria para asegurar que los objetos posean un identificador numérico
interface ConId {
    id: number;
}

// Función genérica restringida a tipos que cumplan con la estructura ConId
function buscarPorId<T extends ConId>(coleccion: T[], idBuscar: number): T | undefined {
    return coleccion.find(elemento => elemento.id === idBuscar);
}

// Estructuras de ejemplo compatibles con la restricción ConId
interface Estudiante extends ConId {
    nombre: string;
    carrera: string;
    edad: number;
    calificaciones: number[];
    calcularPromedio(): number;
}

const grupoEstudiantes: Estudiante[] = [
    { id: 101, nombre: "Valeria", carrera: "Ingeniería de Software", edad: 20, calificaciones: [85, 90, 88], calcularPromedio() { return this.calificaciones.reduce((a, b) => a + b) / this.calificaciones.length; } },
    { id: 102, nombre: "Juan", carrera: "Diseño Interactivo", edad: 21, calificaciones: [92, 88, 95], calcularPromedio() { return this.calificaciones.reduce((a, b) => a + b) / this.calificaciones.length; } }
];

// Prueba de la función genérica restringida con un ID válido
const estudianteEncontrado = buscarPorId(grupoEstudiantes, 101);
console.log("Resultado de búsqueda:", estudianteEncontrado); 
// Imprime: { id: 101, nombre: 'Valeria', carrera: 'Ingeniería de Software' }