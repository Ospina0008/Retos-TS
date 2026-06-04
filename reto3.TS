function potencia(base: number, exponente: number): number {
    // Caso base
    if (exponente === 0) {
        return 1;
    }
    
    // Caso recursivo
    return base * potencia(base, exponente - 1);
}

// Pruebas con tres valores diferentes
console.log(`2^3 = ${potencia(2, 3)}`);
console.log(`5^2 = ${potencia(5, 2)}`);
console.log(`10^4 = ${potencia(10, 4)}`);