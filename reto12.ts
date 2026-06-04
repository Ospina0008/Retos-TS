abstract class Figura {
    abstract calcularArea(): number;
}

class Circulo extends Figura {
    private radio: number;

    constructor(radio: number) {
        super();
        this.radio = radio;
    }

    calcularArea(): number {
        return Math.PI * this.radio * this.radio;
    }
}

class Cuadrado extends Figura {
    private lado: number;

    constructor(lado: number) {
        super();
        this.lado = lado;
    }

    calcularArea(): number {
        return this.lado * this.lado;
    }
}

const coleccionFiguras: Figura[] = [
    new Circulo(5),
    new Cuadrado(4)
];

coleccionFiguras.forEach(figura => {
    console.log(`El área calculada de la figura es: ${figura.calcularArea().toFixed(2)}`);
});