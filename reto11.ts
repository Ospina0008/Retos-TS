class Animal {
    public nombre: string;

    constructor(nombre: string) {
        this.nombre = nombre;
    }

    hacerSonido(): void {
        console.log("Este animal hace un sonido genérico.");
    }
}

class Perro extends Animal {
    override hacerSonido(): void {
        console.log(`${this.nombre} dice: ¡Guau guau!`);
    }
}

class Gato extends Animal {
    override hacerSonido(): void {
        console.log(`${this.nombre} dice: ¡Miau!`);
    }
}

const listaAnimales: Animal[] = [
    new Perro("Firulais"),
    new Gato("Michi"),
    new Perro("Rex")
];

listaAnimales.forEach(animal => {
    animal.hacerSonido();
});