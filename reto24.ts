interface ProductoCarrito {
    nombre: string;
    precio: number;
    sinStock: boolean;
}

const carritoCompras: ProductoCarrito[] = [
    { nombre: "Camisa", precio: 25, sinStock: false },
    { nombre: "Zapatos", precio: 60, sinStock: false },
    { nombre: "Chaqueta", precio: 80, sinStock: true },
    { nombre: "Gorra", precio: 15, sinStock: false }
];

// Comprobar si al menos un producto no tiene stock disponible
const tieneProductosAgotados = carritoCompras.some(producto => producto.sinStock);

console.log("Validación de inventario:");
if (tieneProductosAgotados) {
    console.log("Atención: Hay artículos agotados en su carrito. Revise su pedido.");
} else {
    console.log("Todos los artículos están disponibles. Puede proceder con el pago.");
}