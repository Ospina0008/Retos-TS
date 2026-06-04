// Estructura universal para respuestas de servicios web
interface RespuestaServidor<T> {
    codigoEstado: number;
    exitoso: boolean;
    datos: T;
}

// Interfaces específicas de negocio para poblar el parámetro genérico
interface DetalleProducto {
    id: string;
    nombre: string;
    stock: number;
}

interface InformacionClima {
    ciudad: string;
    temperaturaCelcius: number;
}

// Ejemplo 1: Respuesta del servidor que transporta un producto
const respuestaApiProducto: RespuestaServidor<DetalleProducto> = {
    codigoEstado: 200,
    exitoso: true,
    datos: {
        id: "PROD-99",
        nombre: "Teclado Mecánico RGB",
        stock: 14
    }
};

// Ejemplo 2: Respuesta del servidor que transporta información del clima
const respuestaApiClima: RespuestaServidor<InformacionClima> = {
    codigoEstado: 200,
    exitoso: true,
    datos: {
        ciudad: "Cali",
        temperaturaCelcius: 28
    }
};

console.log("Datos del producto obtenidos:", respuestaApiProducto.datos.nombre);
console.log("Temperatura de la ciudad consultada:", respuestaApiClima.datos.temperaturaCelcius);