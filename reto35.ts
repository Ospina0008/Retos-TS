interface UsuarioCompleto {
    id: string;
    nombre: string;
    correo: string;
    rol: string;
    fechaRegistro: Date;
}

// 1. Uso de Partial: Hace que todas las propiedades sean opcionales (ideal para parches/actualizaciones)
type UsuarioActualizacion = Partial<UsuarioCompleto>;

// 2. Uso de Pick: Elige un conjunto específico de propiedades de la interfaz original
type CredencialesUsuario = Pick<UsuarioCompleto, "correo" | "rol">;

// Prueba de uso de Partial
const datosParaActualizar: UsuarioActualizacion = {
    nombre: "Sofia Lozano" // Solo enviamos el campo que cambió sin errores de compilación
};

// Prueba de uso de Pick
const accesoSesion: CredencialesUsuario = {
    correo: "sofia.l@empresa.com",
    rol: "Administrador"
    // Si intentamos agregar 'nombre' o 'id' aquí, TypeScript marcará un error de compilación
};

console.log("Campos de actualización parcial permitidos:", datosParaActualizar);
console.log("Credenciales extraídas con Pick:", accesoSesion);