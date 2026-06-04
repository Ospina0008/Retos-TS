interface ProductoInventario {
    nombre: string;
    categoria: string;
    cantidad: number;
}

const inventario: ProductoInventario[] = [
    { nombre: "Teclado", categoria: "Electrónica", cantidad: 15 },
    { nombre: "Ratón", categoria: "Electrónica", cantidad: 20 },
    { nombre: "Cuaderno", categoria: "Papelería", cantidad: 50 },
    { nombre: "Bolígrafo", categoria: "Papelería", cantidad: 100 },
    { nombre: "Monitor", categoria: "Electrónica", cantidad: 5 }
];

const totalPorCategoria = inventario.reduce((acumulador: Record<string, number>, producto) => {
    // Si la categoría aún no existe en el acumulador, la inicializamos en 0
    if (!acumulador[producto.categoria]) {
        acumulador[producto.categoria] = 0;
    }
    
    // Sumamos la cantidad del producto actual a su categoría correspondiente
    acumulador[producto.categoria] += producto.cantidad;
    
    return acumulador;
}, {});

console.log("Resumen de inventario por categoría:");
console.log(totalPorCategoria);