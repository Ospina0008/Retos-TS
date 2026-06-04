function validarCorreo(correo: string): void {
    if (!correo.includes("@")) {
        throw new Error(`El formato del correo '${correo}' no es válido, falta el símbolo '@'.`);
    }
    console.log(`El correo '${correo}' se ha validado correctamente.`);
}

try {
    validarCorreo("usuario.prueba@dominio.com");
    validarCorreo("correoInvalido.com"); // Lanzará el error
} catch (error: any) {
    console.log(`Error detectado: ${error.message}`);
} finally {
    console.log("Proceso de validación de credenciales finalizado.");
}