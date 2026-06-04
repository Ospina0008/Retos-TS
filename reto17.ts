function dividir(dividendo: number, divisor: number): number {
    if (divisor === 0) {
        throw new Error("No es posible dividir entre cero.");
    }
    return dividendo / divisor;
}

try {
    const resultadoExitoso = dividir(10, 2);
    console.log(`Resultado de la división: ${resultadoExitoso}`);

    // Intento que provocará la excepción
    const resultadoErroneo = dividir(8, 0);
    console.log(`Este mensaje no se mostrará: ${resultadoErroneo}`);
} catch (error: any) {
    console.log(`Se capturó un error: ${error.message}`);
}