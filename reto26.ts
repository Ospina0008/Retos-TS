interface UsuarioSistema {
    nombre: string;
    rol: string;
    activo: boolean;
}

const usuarios: UsuarioSistema[] = [
    { nombre: "Andrés", rol: "Administrador", activo: true },
    { nombre: "Beatriz", rol: "Editor", activo: true },
    { nombre: "Carlos", rol: "Administrador", activo: false },
    { nombre: "Diana", rol: "Suscriptor", activo: true },
    { nombre: "Eduardo", rol: "Administrador", activo: true }
];

// Filtrar administradores que se encuentren activos
const administradoresActivos = usuarios.filter(usuario => {
    return usuario.rol === "Administrador" && usuario.activo === true;
});

console.log("Total de usuarios registrados:");
console.log(usuarios);

console.log("Administradores activos encontrados:");
console.log(administradoresActivos);