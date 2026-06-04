class Vehiculo {
    public marca: string;

    constructor(marca: string) {
        this.marca = marca;
    }

    encender(): void {
        console.log(`El motor del vehículo ${this.marca} se ha encendido.`);
    }
}

class CocheElectrico extends Vehiculo {
    public autonomia: number;

    constructor(marca: string, autonomia: number) {
        super(marca);
        this.autonomia = autonomia;
    }

    override encender(): void {
        super.encender();
        console.log(`Sistema eléctrico operativo. Autonomía actual: ${this.autonomia} km.`);
    }
}

const miAuto = new CocheElectrico("Tesla", 450);
miAuto.encender();