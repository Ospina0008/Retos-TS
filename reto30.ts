interface PerfilUsuario {
    id: number;
    nombre: string;
    correo: string;
    rol: string;
    pais: string;
}

const usuarioConfig: PerfilUsuario = {
    id: 4501,
    nombre: "Mariana Silva",
    correo: "mariana.silva@empresa.com",
    rol: "Supervisora",
    pais: "México"
};

const { nombre, correo, ...datosAdicionales } = usuarioConfig;

console.log("Variables extraídas individualmente:");
console.log(`- Nombre del usuario: ${nombre}`);
console.log(`- Correo electrónico: ${correo}`);

console.log("\nObjeto con los datos restantes (rest):");
console.log(datosAdicionales);
