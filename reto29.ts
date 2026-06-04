interface ProductoTienda {
    nombre: string;
    precio: number;
}

const catalogo: ProductoTienda[] = [
    { nombre: "Consola de Videojuegos", precio: 500 },
    { nombre: "Audífonos Bluetooth", precio: 80 },
    { nombre: "Smart TV 4K", precio: 750 },
    { nombre: "Mouse Óptico", precio: 25 }
];


const catalogoAscendente = [...catalogo].sort((a, b) => a.precio - b.precio);


const catalogoDescendente = [...catalogo].sort((a, b) => b.precio - a.precio);

console.log("Catálogo Ordenado por Precio Ascendente:");
console.log(catalogoAscendente);

console.log("\nCatálogo Ordenado por Precio Descendente:");
console.log(catalogoDescendente);