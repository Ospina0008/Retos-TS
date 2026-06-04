function cuentaRegresiva(n: number): void {
    // Caso base
    if (n === 0) {
        console.log("¡Despegue!");
        return;
    }
    
    // Imprimir número actual
    console.log(n);
    
    // Llamada recursiva
    cuentaRegresiva(n - 1);
}

// Prueba con n igual a 10
cuentaRegresiva(10);