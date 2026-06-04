const registroEmpleados = new Map<number, string>();

// Insertar datos en el Map
registroEmpleados.set(101, "Laura Benítez");
registroEmpleados.set(102, "Roberto Forero");
registroEmpleados.set(103, "Marta Gómez");

// Buscar un elemento por su clave
const idABuscar = 102;
if (registroEmpleados.has(idABuscar)) {
    console.log(`Empleado encontrado para el ID ${idABuscar}: ${registroEmpleados.get(idABuscar)}`);
} else {
    console.log(`No se encontró ningún empleado con el ID ${idABuscar}`);
}

// Eliminar un registro específico
registroEmpleados.delete(103);

// Recorrer e imprimir todos los elementos restantes
console.log("Listado actual de empleados:");
registroEmpleados.forEach((nombre, id) => {
    console.log(`ID: ${id} | Nombre: ${nombre}`);
});