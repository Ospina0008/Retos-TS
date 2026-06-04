const registroCiudades: string[] = [
    "Bogotá",
    "Madrid",
    "Santiago",
    "Bogotá",
    "Lima",
    "Madrid",
    "Buenos Aires",
    "Lima"
];

// Instanciar un Set pasando el arreglo para filtrar los duplicados
const ciudadesUnicasSet = new Set<string>(registroCiudades);

// Convertir el Set de vuelta a un arreglo convencional
const listaCiudadesLimpa: string[] = [...ciudadesUnicasSet];

console.log("Lista original con elementos duplicados:");
console.log(registroCiudades);

console.log("Lista procesada con elementos únicos:");
console.log(listaCiudadesLimpa);