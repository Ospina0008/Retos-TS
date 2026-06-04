// Simulamos el archivo externo/módulo usando un namespace
namespace ServicioExterno {
    export class ServicioAutenticacion {
        public login(usuario: string, clave: string): boolean {
            if (usuario === "admin" && clave === "12345") {
                console.log("Módulo Auth: Credenciales correctas.");
                return true;
            }
            console.log("Módulo Auth: Acceso denegado.");
            return false;
        }
    }
}

// Consumo de la clase del módulo simulado
const auth = new ServicioExterno.ServicioAutenticacion();
const resultadoAcceso = auth.login("admin", "12345");

console.log(`Resultado final: ¿El usuario pudo ingresar? -> ${resultadoAcceso}`);