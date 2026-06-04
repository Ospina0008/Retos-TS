class Persona {
    public nombre: string;
    public edad: number;

    constructor(nombre: string, edad: number) {
        this.nombre = nombre;
        this.edad = edad;
    }

    presentarse(): void {
        console.log(`Hola, mi nombre es ${this.nombre} y tengo ${this.edad} años.`);
    }
}

class Empleado extends Persona {
    public puesto: string;

    constructor(nombre: string, edad: number, puesto: string) {
        super(nombre, edad);
        this.puesto = puesto;
    }

    mostrarDetalles(): void {
        this.presentarse();
        console.log(`Mi puesto de trabajo es: ${this.puesto}.`);
    }
}

const empleado1 = new Empleado("Laura", 28, "Desarrolladora Backend");
empleado1.mostrarDetalles();