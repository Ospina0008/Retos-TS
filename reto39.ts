class Pila<T> {
    private elementos: T[] = [];

    // Agrega un elemento a la parte superior de la pila
    public apilar(item: T): void {
        this.elementos.push(item);
    }

    // Retira y devuelve el último elemento, o undefined si está vacía
    public desapilar(): T | undefined {
        return this.elementos.pop();
    }

    // Devuelve el número total de elementos
    public tamanio(): number {
        return this.elementos.length;
    }

    // Indica si la pila no tiene elementos
    public vacia(): boolean {
        return this.elementos.length === 0;
    }
}

// Prueba 1: Pila de números
const pilaNumeros = new Pila<number>();
pilaNumeros.apilar(10);
pilaNumeros.apilar(20);
console.log("Tamaño de pila de números:", pilaNumeros.tamanio()); // Imprime: 2
console.log("Elemento desapilado:", pilaNumeros.desapilar()); // Imprime: 20

// Prueba 2: Pila de cadenas de texto (strings)
const pilaTexto = new Pila<string>();
pilaTexto.apilar("Petición A");
pilaTexto.apilar("Petición B");
console.log("¿Está vacía la pila de texto?:", pilaTexto.vacia()); // Imprime: false
console.log("Elemento desapilado:", pilaTexto.desapilar()); // Imprime: Petición B