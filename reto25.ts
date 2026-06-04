interface ProductoBase {
    nombre: string;
    precio: number;
}

const productosTienda: ProductoBase[] = [
    { nombre: "Laptop", precio: 1200 },
    { nombre: "Celular", precio: 600 },
    { nombre: "Teclado", precio: 45 },
    { nombre: "Monitor", precio: 250 }
];

// Generar un nuevo arreglo con los precios calculados con IVA
const productosConIva = productosTienda.map(producto => {
    return {
        nombre: producto.nombre,
        precioFinal: producto.precio * 1.19
    };
});

console.log("Arreglo original (Precios base):");
console.log(productosTienda);

console.log("Nuevo arreglo (Precios con IVA del 19%):");
console.log(productosConIva);