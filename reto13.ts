interface Volador {
    volar(): void;
}

class Ave implements Volador {
    public especie: string;

    constructor(especie: string) {
        this.especie = especie;
    }

    volar(): void {
        console.log(`El ${this.especie} despliega sus alas y comienza a volar.`);
    }
}

class Avion implements Volador {
    public modelo: string;

    constructor(modelo: string) {
        this.modelo = modelo;
    }

    volar(): void {
        console.log(`El avión ${this.modelo} enciende sus turbinas y despega en la pista.`);
    }
}

const aguila = new Ave("Águila Real");
const boeing = new Avion("Boeing 747");

aguila.volar();
boeing.volar();