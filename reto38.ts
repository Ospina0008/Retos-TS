// Declaración del Namespace para agrupar lógica financiera
namespace Finanzas {
    // Es obligatorio usar 'export' dentro del namespace para que sea accesible desde fuera
    export interface Factura {
        id: number;
        cliente: string;
        subtotal: number;
    }

    export function calcularIva(monto: number): number {
        const TASA_IVA = 0.19; // 19%
        return monto * TASA_IVA;
    }
}

// Consumo de los elementos estructurados dentro del Namespace utilizando la notación de punto
const miFactura: Finanzas.Factura = {
    id: 9941,
    cliente: "Almacenes Éxito",
    subtotal: 150000
};

const impuestoCalculado = Finanzas.calcularIva(miFactura.subtotal);
const totalAPagar = miFactura.subtotal + impuestoCalculado;

console.log(`Cliente: ${miFactura.cliente}`);
console.log(`Subtotal: $${miFactura.subtotal}`);
console.log(`IVA (19%): $${impuestoCalculado}`);
console.log(`Total Neto a Pagar: $${totalAPagar}`);