interface ArticuloTienda {
    sku: string;
    titulo: string;
    precio: number;
    categoria: string;
}

// 1. Uso de Omit: Crea un tipo omitiendo explícitamente las propiedades indicadas
type FormularioNuevoArticulo = Omit<ArticuloTienda, "sku">;

// 2. Uso de Readonly: Hace que todas las propiedades de la estructura sean inmutables
type ConfiguracionInmutable = Readonly<{
    urlApi: string;
    timeoutMs: number;
}>;

// Prueba de Omit: Útil cuando el backend autogenera el identificador único (SKU)
const nuevoProducto: FormularioNuevoArticulo = {
    titulo: "Silla Ergonómica Pro",
    precio: 210,
    categoria: "Mobiliario"
};

// Prueba de Readonly: Proteger variables globales del sistema
const configGlobal: ConfiguracionInmutable = {
    urlApi: "https://api.miempresa.com/v1",
    timeoutMs: 5000
};

// Si descomentas la siguiente línea, TypeScript generará un error de compilación:
// configGlobal.timeoutMs = 10000; // Error: Cannot assign to 'timeoutMs' because it is a read-only property.

console.log("Datos de formulario capturados (sin SKU):", nuevoProducto);
console.log("Configuración del sistema leída correctamente:", configGlobal.urlApi);