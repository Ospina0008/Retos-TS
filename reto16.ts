class UsuarioSistema {
    // Propiedad estática privada compartida por todas las instancias
    private static totalUsuarios: number = 0;
    public nombre: string;

    constructor(nombre: string) {
        this.nombre = nombre;
        // Cada vez que se crea un objeto, incrementamos la variable de la clase
        UsuarioSistema.totalUsuarios++;
    }

    // Método estático para acceder a la propiedad privada
    public static obtenerTotalUsuarios(): number {
        return UsuarioSistema.totalUsuarios;
    }
}

console.log(`Usuarios al iniciar el sistema: ${UsuarioSistema.obtenerTotalUsuarios()}`);

const usr1 = new UsuarioSistema("Alice");
const usr2 = new UsuarioSistema("Bob");
const usr3 = new UsuarioSistema("Charlie");

console.log(`Se ha registrado a: ${usr1.nombre}`);
console.log(`Se ha registrado a: ${usr2.nombre}`);
console.log(`Se ha registrado a: ${usr3.nombre}`);

// Consultamos el contador global desde la clase
console.log(`Cantidad total de usuarios activos: ${UsuarioSistema.obtenerTotalUsuarios()}`);