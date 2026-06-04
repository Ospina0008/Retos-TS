class Rectangulo {
    base: number;
    altura: number;

    constructor(base: number, altura: number) {
        this.base = base;
        this.altura = altura;
    }

    calcularArea(): number {
        return this.base * this.altura;
    }

    calcularPerimetro(): number {
        return (this.base * 2) + (this.altura * 2);
    }
}

const miRectangulo = new Rectangulo(15, 8);

console.log(`Base: ${miRectangulo.base}, Altura: ${miRectangulo.altura}`);
console.log(`Área del rectángulo: ${miRectangulo.calcularArea()}`);
console.log(`Perímetro del rectángulo: ${miRectangulo.calcularPerimetro()}`);