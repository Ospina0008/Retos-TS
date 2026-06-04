class Estudiante {
    nombre: string;
    edad: number;
    calificaciones: number[];

    constructor(nombre: string, edad: number, calificaciones: number[]) {
        this.nombre = nombre;
        this.edad = edad;
        this.calificaciones = calificaciones;
    }

    calcularPromedio(): number {
        if (this.calificaciones.length === 0) {
            return 0;
        }
        
        let suma = 0;
        for (let i = 0; i < this.calificaciones.length; i++) {
            suma += this.calificaciones[i];
        }
        
        return suma / this.calificaciones.length;
    }
}

const estudiante1 = new Estudiante("Carlos", 20, [85, 90, 78, 92]);
const promedio = estudiante1.calcularPromedio();

console.log(`Estudiante: ${estudiante1.nombre} (${estudiante1.edad} años)`);
console.log(`Calificaciones: ${estudiante1.calificaciones.join(", ")}`);
console.log(`Promedio final: ${promedio}`);