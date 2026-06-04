class Usuario {
    private _nombre: string;
    private _edad: number;

    constructor(nombre: string, edad: number) {
        this._nombre = nombre;
        this._edad = edad;
    }

    get nombre(): string {
        return this._nombre;
    }

    get edad(): number {
        return this._edad;
    }

    set edad(nuevaEdad: number) {
        if (nuevaEdad > 0 && nuevaEdad <= 120) {
            this._edad = nuevaEdad;
        } else {
            console.log(`Error: La edad ${nuevaEdad} no es válida.`);
        }
    }

    mostrarInformacion(): void {
        console.log(`Nombre: ${this._nombre}, Edad: ${this._edad}`);
    }
}

const usuario1 = new Usuario("Ana", 25);
usuario1.mostrarInformacion();

// Modificar edad con un valor válido
usuario1.edad = 30;
console.log(`Nueva edad registrada: ${usuario1.edad}`);

// Intentar modificar con un valor inválido
usuario1.edad = -5;
usuario1.edad = 150;

usuario1.mostrarInformacion();