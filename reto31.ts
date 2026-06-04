function obtenerPrimerElemento<T>(arreglo: T[]): T | undefined {
    // Retorna el primer elemento o undefined si el arreglo está vacío
    return arreglo[0];
}

// Prueba con un arreglo de strings
const nombres: string[] = ["Ana", "Pedro", "Luis"];
const primerNombre = obtenerPrimerElemento(nombres); 
console.log(`Primer nombre: ${primerNombre}`); // Tipo detectado automáticamente: string

// Prueba con un arreglo de números
const edades: number[] = [25, 30, 18, 42];
const primeraEdad = obtenerPrimerElemento(edades);
console.log(`Primera edad: ${primeraEdad}`); // Tipo detectado automáticamente: number