interface Producto {
    id: number;
    nombre: string;
    precio: number;
    descuento?: number;
    descripcion?: string;
}

const productoCompleto: Producto = {
    id: 1,
    nombre: "Monitor Gamer",
    precio: 300,
    descuento: 50,
    descripcion: "Monitor de 24 pulgadas con 144Hz"
};

const productoBasico: Producto = {
    id: 2,
    nombre: "Teclado Membrana",
    precio: 20
};

function calcularPrecioFinal(producto: Producto): void {
    const descuentoAplicado = producto.descuento || 0;
    const precioFinal = producto.precio - descuentoAplicado;
    
    console.log(`ID: ${producto.id} - Producto: ${producto.nombre}`);
    console.log(`Precio Base: $${producto.precio}`);
    if (producto.descuento) {
        console.log(`Descuento: $${producto.descuento}`);
    }
    console.log(`Precio Final: $${precioFinal}`);
    if (producto.descripcion) {
        console.log(`Descripcion: ${producto.descripcion}`);
    }
    console.log("-----------------------------------------");
}

calcularPrecioFinal(productoCompleto);
calcularPrecioFinal(productoBasico);