class Caja<T> {
    private contenido: T;

    constructor(contenidoInicial: T) {
        this.contenido = contenidoInicial;
    }

    public obtenerContenido(): T {
        return this.contenido;
    }

    public actualizarContenido(nuevoContenido: T): void {
        this.contenido = nuevoContenido;
        console.log("El contenido de la caja ha sido actualizado.");
    }
}

// Instancia de una caja que almacena un objeto de texto
const cajaTexto = new Caja<string>("Documento Confidencial");
console.log(`Contenido actual: ${cajaTexto.obtenerContenido()}`);
cajaTexto.actualizarContenido("Contrato Firmado");

// Instancia de una caja que almacena un valor numérico
const cajaNumero = new Caja<number>(100);
console.log(`Valor en la caja fuerte: ${cajaNumero.obtenerContenido()}`);